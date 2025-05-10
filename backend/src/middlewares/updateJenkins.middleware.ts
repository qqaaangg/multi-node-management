import { resetJobConfiguration } from '@utils/jenkins';

export const UpdateJob = async (job: string) => {
    await resetJobConfiguration(job);
};
