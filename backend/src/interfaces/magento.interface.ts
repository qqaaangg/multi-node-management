export interface Version {
    id?: number;
    name: string;
    fileName: string;
    type: string;
}

export interface Module {
    id?: number;
    name: string;
    composerName?: string;
    repoName?: string;
    additionConfig?: string;
    customRepo?: string;
}
