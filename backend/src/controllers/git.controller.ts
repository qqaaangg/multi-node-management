import { NextFunction, Request, Response } from 'express';
import { Container } from 'typedi';
import { SkypeService } from '@services/skype.service';
import { GitService } from "@services/git.service";
import {
    GitRequest, GitRevertRequest,
    GitMergeRequest,
    GitGoliveRequest,
    GitInfoRequest
} from "@interfaces/gits.interface";
import { Repository, BranchRestrictions } from "@interfaces/bitbucket.interface";
import { logger } from "@utils/logger";

export class GitController {
    public gitService = Container.get(GitService);
    public skypeService = Container.get(SkypeService);

    public info = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let messages = [];
            let warnings = [];
            let errors = [];
            const infoRequest: GitInfoRequest = req.body;
            this.gitService.setup(infoRequest, req);
            this.skypeService.project = infoRequest.project
            if (infoRequest.project !== null && infoRequest.project.length > 0) {
                messages.push(`Project: ${infoRequest.project}`);
            } else {
                messages.push(`Missing PROJECT_NAME in Jenkinsfile`);
            }
            if (infoRequest.repository !== null && infoRequest.workspace !== null && infoRequest.workspace.length > 0 && infoRequest.repository.length > 0) {
                messages.push(`Workspace: ${infoRequest.workspace}`);
                try {
                    await this.gitService.getRepository();
                } catch (e) {
                    errors.push(e.message)
                }
            } else {
                messages.push(`Missing GIT_WORKSPACE or GIT_REPOSITORY in Jenkinsfile`);
            }
            if (infoRequest.staging.length > 0) {
                messages.push(`Staging branch: ${infoRequest.staging}`);
                try {
                    await this.gitService.validateBranch(infoRequest.staging)
                } catch (e) {
                    errors.push(e.message)
                }
            }
            if (infoRequest.develop.length > 0) {
                messages.push(`Develop branch: ${infoRequest.develop}`);
                try {
                    await this.gitService.validateBranch(infoRequest.develop)
                    const branchRestrictions: BranchRestrictions = await this.gitService.getBranchRestrictions(infoRequest.develop);
                    branchRestrictions.values.forEach(restrict => {
                        if (restrict.kind === 'delete') {
                            messages.push(`Not allow deleting ${infoRequest.develop}`)
                        }
                        if (restrict.kind === 'push') {
                            const groups = restrict.groups.map(group => {
                                return group.name;
                            })
                            const users = restrict.users.map(user => {
                                return user.display_name;
                            })
                            messages.push(`${users.concat(groups).join(', ')} has write access to ${infoRequest.develop}`)
                        }
                        if (restrict.kind === 'restrict_merges') {
                            const groups = restrict.groups.map(group => {
                                return group.name;
                            })
                            const users = restrict.users.map(user => {
                                return user.display_name;
                            })
                            messages.push(`${users.concat(groups).join(', ')} has merge access to ${infoRequest.develop}`)
                        }
                    });
                } catch (e) {
                    errors.push(e.message)
                }
            }
            if (infoRequest.production.length > 0) {
                messages.push(`Production branch: ${infoRequest.production}`);
                try {
                    await this.gitService.validateBranch(infoRequest.production);
                    const branchRestrictions: BranchRestrictions = await this.gitService.getBranchRestrictions(infoRequest.production);
                    branchRestrictions.values.forEach(restrict => {
                        if (restrict.kind === 'delete') {
                            messages.push(`Not allow deleting ${infoRequest.production}`)
                        }
                        if (restrict.kind === 'push') {
                            const groups = restrict.groups.map(group => {
                                return group.name;
                            })
                            const users = restrict.users.map(user => {
                                return user.display_name;
                            })
                            messages.push(`${users.concat(groups).join(', ')} has write access to ${infoRequest.production}`)
                        }
                        if (restrict.kind === 'restrict_merges') {
                            const groups = restrict.groups.map(group => {
                                return group.name;
                            })
                            const users = restrict.users.map(user => {
                                return user.display_name;
                            })
                            messages.push(`${users.concat(groups).join(', ')} has merge access to ${infoRequest.production}`)
                        }
                    });
                } catch (e) {
                    errors.push(e.message)
                }
            }
            if (infoRequest.production.length > 0 && infoRequest.develop.length > 0) {
                const diffStat = await this.gitService.diffStat(infoRequest.develop, infoRequest.production);
                if (GitService.DIFFSTAT_UNMERGED === diffStat) {
                    errors.push(`${infoRequest.develop} is not merged to ${infoRequest.production}`);
                }
                if (GitService.DIFFSTAT_CONFLICTED === diffStat) {
                    errors.push(`${infoRequest.develop} and ${infoRequest.production} conflicted`);
                }
            }
            await this.skypeService.send(messages.join('\n'))
            await this.skypeService.send(warnings.join('\n'))
            await this.skypeService.send(errors.join('\n'))
            res.status(201).json({ data: {}, message: 'Skype sent' });
        } catch (error) {
            next(error);
        }
    };
    public gostaging = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const gitMergeRequest: GitMergeRequest = req.body;
            let message = [];
            this.gitService.setup(gitMergeRequest, req);
            this.skypeService.project = gitMergeRequest.project
            const branches = gitMergeRequest.source;
            for (let index = 0; index < branches.length; index++) {
                try {
                    const goStagingBranch = await this.gitService.validateGoStaging(branches[index], gitMergeRequest.destination)
                    const prId: Number = await this.gitService.getPR(
                        goStagingBranch,
                        gitMergeRequest.destination
                    )
                    if (prId > 0) {
                        await this.gitService.validateStagingPR(prId);
                        await this.gitService.mergePR(prId);
                        message.push(`${goStagingBranch} and ${gitMergeRequest.destination} merged`);
                    } else {
                        await this.gitService.createPR(
                            goStagingBranch,
                            gitMergeRequest.destination,
                            `Created PR from gostaging command`
                        )
                        message.push(`${goStagingBranch} and ${gitMergeRequest.destination} missing PR, try again after CI/CD build success`);
                    }
                } catch (e) {
                    message.push(e.message);
                }
            }
            await this.skypeService.send(message.join('\n'));
            res.status(201).json({ data: {}, message: message.join('\n') });
        } catch (error) {
            next(error);
        }
    };
    public golive = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const gitGoliveRequest: GitGoliveRequest = req.body;
            let message = [];
            let errorCount = 0;
            this.gitService.setup(gitGoliveRequest, req);
            this.skypeService.project = gitGoliveRequest.project
            const branches = gitGoliveRequest.source;
            for (let index = 0; index < branches.length; index++) {
                try {
                    await this.gitService.validateConflict(branches[index], gitGoliveRequest.destination)
                    if (!(await this.gitService.isMerge(branches[index], gitGoliveRequest.destination))) {
                        const preparePrId: Number = await this.gitService.createPR(
                            branches[index],
                            gitGoliveRequest.destination,
                            `Merged ${branches[index]} and ${gitGoliveRequest.destination} from bot`
                        )
                        if (preparePrId > 0) {
                            await this.gitService.mergePR(preparePrId);
                            message.push(`${branches[index]} and ${gitGoliveRequest.destination} merged`);
                        }
                    } else {
                        message.push(`${branches[index]} and ${gitGoliveRequest.destination} merged`);
                    }
                } catch (e) {
                    errorCount++;
                    message.push(e.message);
                }
            }
            if (errorCount === 0) {
                const golivePrID: Number = await this.gitService.createPR(
                    gitGoliveRequest.destination,
                    gitGoliveRequest.production,
                    `Golive ${gitGoliveRequest.source} from bot`
                )
                message.push(`${gitGoliveRequest.destination} and ${gitGoliveRequest.production} merged`);
                await this.gitService.mergePR(golivePrID);
            }

            this.skypeService.send(message.join('\n'));
            res.status(201).json({ data: {}, message: message.join('\n') });
        } catch (error) {
            next(error);
        }
    };
    public merge = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const gitMergeRequest: GitMergeRequest = req.body;
            let message = [];
            this.gitService.setup(gitMergeRequest, req);
            this.skypeService.project = gitMergeRequest.project
            const branches = gitMergeRequest.source;
            for (let index = 0; index < branches.length; index++) {
                try {
                    await this.gitService.validateConflict(branches[index], gitMergeRequest.destination)
                    const prId: Number = await this.gitService.createPR(
                        branches[index],
                        gitMergeRequest.destination,
                        `Merged ${branches[index]} and ${gitMergeRequest.destination} from bot`
                    )
                    if (prId > 0) {
                        await this.gitService.mergePR(prId);
                        message.push(`${branches[index]} and ${gitMergeRequest.destination} merged`);
                    }
                } catch (e) {
                    message.push(e.message);
                }
            }
            this.skypeService.send(message.join('\n'));
            res.status(201).json({ data: {}, message: message.join('\n') });
        } catch (error) {
            next(error);
        }
    };
    public log = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const body: GitRequest = req.body;
            console.log(body, req.header('Authorization'));

            res.status(201).json({ data: {}, message: 'log' });
        } catch (error) {
            next(error);
        }
    };
    public getRevertHash = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const gitRevertRequest: GitRevertRequest = req.body;
            this.gitService.setup(gitRevertRequest, req);
            const hash = await this.gitService.getRevertHash(gitRevertRequest);
            res.status(201).send(hash);
        } catch (error) {
            res.status(201).send('');
            next(error);
        }
    };
    public revert = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const gitRevertRequest: GitRevertRequest = req.body;
            this.gitService.setup(gitRevertRequest, req);
            this.skypeService.project = gitRevertRequest.project
            const revertPr: Number = await this.gitService.createPR(
                GitService.REVERT_PREFIX + gitRevertRequest.source,
                gitRevertRequest.destination,
                `Revert ${gitRevertRequest.source} from bot`
            )
            await this.gitService.mergePR(revertPr, true);
            const restoredPr: Number = await this.gitService.createPR(
                GitService.RESTORED_PREFIX + gitRevertRequest.source,
                gitRevertRequest.source,
                `Restored ${gitRevertRequest.source} from bot`
            );
            await this.gitService.mergePR(restoredPr, true);
            this.skypeService.send(`Revert ${gitRevertRequest.source} from ${gitRevertRequest.destination}`);
            res.status(201).send(true);
        } catch (error) {
            next(error);
        }
    };
}
