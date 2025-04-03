export interface GitRequest {
    workspace: string;
    repository: string;
    project: string;
}

export interface GitMergeRequest extends GitRequest {
    source: string[];
    destination: string;
}

export interface GitRevertRequest extends GitRequest {
    source: string;
    destination: string;
}

export interface GitInfoRequest extends GitRequest {
    production: string;
    staging: string;
    develop: string;
}

export interface GitGoliveRequest extends GitMergeRequest {
    production: string;
}

