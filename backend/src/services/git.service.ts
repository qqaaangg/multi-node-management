import { Service } from 'typedi';
import { GitRequest, GitRevertRequest } from "@interfaces/gits.interface";
import fetch from 'make-fetch-happen';
import { HttpException } from "@exceptions/httpException";
import { Request } from "express";
import { BitbucketError, Branch, BranchRestrictions, Repository } from "@interfaces/bitbucket.interface";
import { logger } from "@utils/logger";

@Service()
export class GitService {
  static DIFFSTAT_CONFLICTED = 'diffstat-conflicted';
  static DIFFSTAT_MERGED = 'diffstat-merged';
  static DIFFSTAT_UNMERGED = 'diffstat-unmerged';
  static DIFFSTAT_NOTFOUND = 'diffstat-notfound';
  static REVERT_PREFIX = 'revert-';
  static RESTORED_PREFIX = 'restored-';
  static STAGING_BRANCH_PREFIX = 'staging-';
  static BUILD_SUCCESSFUL = 'SUCCESSFUL';
  private headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'Authorization': ''
  }
  private _workspace: string;
  private _repo: string;
  private _project: string;
  get repo(): string {
    return this._repo;
  }
  get workspace(): string {
    return this._workspace;
  }
  get project(): string {
    return this._project;
  }

  public setup(gitRequest: GitRequest, req: Request): void {
    this.headers.Authorization = req.header('Authorization');
    this._workspace = gitRequest.workspace;
    this._repo = gitRequest.repository;
    this._project = gitRequest.project;
  }
  public async test(gitRequest: GitRequest): Promise<void> {
    const headers = this.headers;
    await fetch(
      `https://api.bitbucket.org/2.0/repositories/${this.workspace}/${this.repo}`,
      { method: 'get', headers: headers }
    ).then(res => {
      return res.json()
    }).then(body => {
      logger.info(body)
    });
  }
  public async getRevertHash(gitRevertRequest: GitRevertRequest): Promise<string> {
    const headers = this.headers;
    if (GitService.DIFFSTAT_NOTFOUND !== await this.diffStat(GitService.REVERT_PREFIX + gitRevertRequest.source, gitRevertRequest.destination)) {
      throw new Error(`${GitService.REVERT_PREFIX + gitRevertRequest.destination} exist`);
    }
    if (GitService.DIFFSTAT_NOTFOUND !== await this.diffStat(GitService.RESTORED_PREFIX + gitRevertRequest.source, gitRevertRequest.destination)) {
      throw new Error(`${GitService.RESTORED_PREFIX + gitRevertRequest.destination} exist`);
    }
    if (GitService.DIFFSTAT_MERGED !== await this.diffStat(gitRevertRequest.source, gitRevertRequest.destination)) {
      throw new Error(`${gitRevertRequest.destination} AND ${gitRevertRequest.source} not fully merge`);
    }
    const query = `destination.branch.name="${gitRevertRequest.destination}" AND source.branch.name="${gitRevertRequest.source}" AND state="MERGED"`
    return await fetch(
      `https://api.bitbucket.org/2.0/repositories/${this.workspace}/${this.repo}/pullrequests/?q=${encodeURIComponent(query)}`,
      { method: 'get', headers: headers }
    ).then(res => {
      if (res.status == 200) {
        return res.json();
      }
      throw new HttpException(res.status, `Search pullrequest return status ${res.status}`);
    }).then(body => {
      if (body.values.length > 0) {
        return body.values[0].merge_commit.hash;
      }
      throw new Error(`${gitRevertRequest.destination} AND ${gitRevertRequest.source} not merge yet`);
    });
  }
  public async getPR(source: string, destination: string, title: string = ''): Promise<Number> {
    const headers = this.headers;
    const endpoint = `https://api.bitbucket.org/2.0/repositories/${this.workspace}/${this.repo}/pullrequests`;
    const findQuery = `state = "OPEN" AND destination.branch.name = "${destination}" AND source.branch.name = "${source}"`;
    return await fetch(
      endpoint + '?q=' + findQuery,
      { method: 'get', headers: headers }
    ).then(async res => {
      const body = await res.json();
      if (res.status >= 200 && res.status < 300) {
        if (body.values.length > 0) {
          return body.values[0].id;
        } else {
          return 0;
        }
      }
      if (res.status >= 400) {
        logger.info(body);
        throw new HttpException(res.status, `FindPR between ${source} and ${destination} failed`);
      }
    });
  }
  public async createPR(source: string, destination: string, title: string = ''): Promise<Number> {
    const headers = this.headers;
    const endpoint = `https://api.bitbucket.org/2.0/repositories/${this.workspace}/${this.repo}/pullrequests`;
    const body = {
      title: title,
      source: {
        branch: {
          name: source
        }
      },
      destination: {
        branch: {
          name: destination
        }
      }
    }
    const existPR = await this.getPR(source, destination);
    return (existPR > 0) ? existPR : await fetch(
      endpoint,
      { method: 'post', headers: headers, body: JSON.stringify(body) }
    ).then(async res => {
      const body = await res.json();
      if (res.status >= 200 && res.status < 300) {
        return body;
      }
      if (res.status >= 400) {
        logger.info(body);
        throw new HttpException(res.status, `CreatePR between ${source} and ${destination} failed`);
      }
    }).then(body => {
      return body.id;
    });
  }
  public async validateStagingPR(prId: Number): Promise<void> {
    const headers = this.headers;
    const endpoint = `https://api.bitbucket.org/2.0/repositories/${this.workspace}/${this.repo}/pullrequests/${prId}/statuses?q=${encodeURIComponent(`type= "build" AND name ~ "PR-${prId}"`)}`
    await fetch(
      endpoint,
      { method: 'get', headers: headers }
    ).then(async res => {
      const body = await res.json();
      if (res.status >= 200 && res.status < 300) {
        if (body.values.length === 0 || body.values[0].state !== GitService.BUILD_SUCCESSFUL) {
          throw new Error(`PR NOT PASS CICD BUILD`);
        }
      }
      if (res.status >= 400) {
        logger.info(body);
        throw new HttpException(res.status, `MergePR ${prId} failed`);
      }
    });
  }
  public async getBranch(branch: string): Promise<Branch> {
    const headers = this.headers;
    const endpoint = `https://api.bitbucket.org/2.0/repositories/${this.workspace}/${this.repo}/refs/branches/${branch}`
    return await fetch(
      endpoint,
      { method: 'get', headers: headers }
    ).then(async res => {
      if (res.status === 404) {
        throw new Error(`Branch ${branch} not exist`);
      }
      if (res.status >= 400) {
        logger.info(await res.json());
        throw new HttpException(res.status, `Get branch ${branch} failed`);
      }
      return await res.json();
    });
  }
  public async validateBranch(branch: string): Promise<void> {
    await this.getBranch(branch);
  }

  public async getRepository(): Promise<Repository> {
    const headers = this.headers;
    const endpoint = `https://api.bitbucket.org/2.0/repositories/${this.workspace}/${this.repo}`
    return await fetch(
      endpoint,
      { method: 'get', headers: headers }
    ).then(async res => {
      if (res.status >= 200 && res.status < 300) {
        const body: Repository = await res.json();
        return body;
      }
      if (res.status === 404) {
        const body: BitbucketError = await res.json();
        throw new Error(body.error.message);
      }
      if (res.status >= 400) {
        logger.info(await res.text());
        throw new HttpException(res.status, `Get repository ${this.workspace}/${this.repo} failed`);
      }
    });
  }
  public async getBranchRestrictions(branch: string): Promise<BranchRestrictions> {
    const headers = this.headers;
    const endpoint = `https://api.bitbucket.org/2.0/repositories/${this.workspace}/${this.repo}/branch-restrictions?pattern=${branch}&branch_match_kind=glob`
    return await fetch(
      endpoint,
      { method: 'get', headers: headers }
    ).then(async res => {
      if (res.status >= 200 && res.status < 300) {
        const body: BranchRestrictions = await res.json();
        return body;
      }
      if (res.status === 404) {
        const body: BitbucketError = await res.json();
        throw new Error(body.error.message);
      }
      if (res.status >= 400) {
        logger.info(await res.text());
        throw new HttpException(res.status, `Get branch restrictions ${this.workspace}/${this.repo} failed`);
      }
    });
  }
  public async mergePR(prId: Number, isDeleteBranch: boolean = false): Promise<boolean> {
    const headers = this.headers;
    const endpoint = `https://api.bitbucket.org/2.0/repositories/${this.workspace}/${this.repo}/pullrequests/${prId}/merge`
    await fetch(
      endpoint,
      { method: 'post', headers: headers, body: JSON.stringify({ type: 'ci-cd', close_source_branch: isDeleteBranch }) }
    ).then(async res => {
      const body = await res.json();
      if (res.status >= 200 && res.status < 300) {
        return body.id;
      }
      if (res.status >= 400) {
        logger.info(body);
        throw new HttpException(res.status, `MergePR ${prId} failed`);
      }
    });
    return true;
  }
  public async createBranch(newBranch, source): Promise<Branch> {
    const headers = this.headers;
    const diffStatEndpoint = `https://api.bitbucket.org/2.0/repositories/${this.workspace}/${this.repo}/refs/branches`
    const sourceBranch: Branch = await this.getBranch(source);
    const body = {
      name: newBranch,
      target: {
        hash: sourceBranch.target.hash
      }
    }
    return await fetch(
      diffStatEndpoint,
      { method: 'post', headers: headers, body: JSON.stringify(body) }
    ).then(async res => {
      if (res.status >= 400) {
        logger.info(await res.json());
        throw new HttpException(res.status, `Create branch ${newBranch} failed`);
      }
      return await res.json();
    });
  }
  public async validateConflict(target, destination): Promise<void> {
    const diffState = await this.diffStat(target, destination);
    if (diffState === GitService.DIFFSTAT_CONFLICTED) {
      throw new Error(`${target} and ${destination} conflicted`)
    }
  }
  public async isMerge(target, destination): Promise<boolean> {
    const diffState = await this.diffStat(target, destination);
    return diffState === GitService.DIFFSTAT_MERGED;
  }
  public async validateGoStaging(target, destination): Promise<string> {
    let branchToValidate = target;
    let hasStagingBranch = true;
    try {
      await this.validateBranch(GitService.STAGING_BRANCH_PREFIX + target);
      const syncStat = await this.diffStat(target, GitService.STAGING_BRANCH_PREFIX + target);
      if (syncStat === GitService.DIFFSTAT_MERGED) {
        branchToValidate = GitService.STAGING_BRANCH_PREFIX + target;
      }
    } catch (e) {
      hasStagingBranch = false;
      logger.info('branch staging not exist, validate original branch')
    }

    const diffState = await this.diffStat(branchToValidate, destination);
    if (diffState === GitService.DIFFSTAT_MERGED) {
      throw new Error(`${branchToValidate} and ${destination} merged`)
    }
    if (diffState === GitService.DIFFSTAT_CONFLICTED) {
      if (!hasStagingBranch) {
        await this.createBranch(GitService.STAGING_BRANCH_PREFIX + target, target)
      }
      throw new Error(`${branchToValidate} and ${destination} conflicted, fix on branch ${GitService.STAGING_BRANCH_PREFIX + target} and try again`)
    }
    return branchToValidate;
  }
  public async diffStat(target, destination): Promise<string> {
    const headers = this.headers;
    const diffStatEndpoint = `https://api.bitbucket.org/2.0/repositories/${this.workspace}/${this.repo}/diffstat/${target}..${destination}`
    return await fetch(
      diffStatEndpoint,
      { method: 'get', headers: headers }
    ).then(async res => {
      const body = await res.json();
      if (res.status >= 200 && res.status < 300) {
        if (body.values.length === 0) {
          return GitService.DIFFSTAT_MERGED;
        }
        const statList = body.values.filter(diffStat => {
          return diffStat.status === 'merge conflict';
        });
        if (statList.length > 0) {
          return GitService.DIFFSTAT_CONFLICTED;
        }
        return GitService.DIFFSTAT_UNMERGED;
      }
      if (res.status === 404) {
        return GitService.DIFFSTAT_NOTFOUND;
      }
      if (res.status >= 400) {
        logger.info(body);
        throw new HttpException(res.status, `Check conflict between ${target} and ${destination} failed`);
      }
    });
  }
}
