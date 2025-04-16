interface Version {
    id?: number;
    name: string;
    fileName: string;
}

interface Modules {
    id?: number;
    name: string;
    composerName?: string;
    repoName?: string;
    additionConfig?: string;
    customRepo?: string;
}
