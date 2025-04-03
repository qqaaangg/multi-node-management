interface Link {
    href: string
}

interface Links {
    html: Link
}

interface User {
    display_name: string
}

interface Group {
    name: string
}

interface Commit {
    hash: string,
    type: string
}

export interface Branch {
    name: string,
    target: Commit,
    links: Links,
    type: string
}

interface BranchRestriction {
    type: string,
    pattern: string,
    kind: string,
    groups: Group[],
    users: User[]
}

export interface BranchRestrictions {
    values: BranchRestriction[],
    page: Number,
    size: Number
}

export interface Project {
    links: Links,
    type: string;
    key: string;
}

export interface Repository {
    links: Links,
    project: Project,
    is_private: boolean
}

interface Error {
    message: string,
    detail: string,
    data: {}
}

export interface BitbucketError {
    type: string,
    error: Error
}
