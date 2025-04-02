export const LogService = {
    getData() {
        return [
            {
                created_at: '2025-03-10 00:20:37',
                name: 'bsupport-7730',
                created_by: 'Đinh Vgfnfnfgăn Quang',
                description: 'update',
                link: 'https://xteam.bsscommerce.com/files/ansible-log/core-composer.log',
                type: 'rdsm2'
            },
            {
                created_at: '2025-03-10 00:10:37',
                name: 'bsupport-7730',
                created_by: 'Đinh Văn Qfmfgmuang',
                description: 'update',
                link: 'https://xteam.bsscommerce.com/files/ansible-log/core-composer3.log',
                type: 'rdsm2'
            },
            {
                created_at: '2025-03-10 00:00:37',
                name: 'bsupport-7730',
                created_by: 'Đinh Văn Quafgnfgnfng',
                description: 'create',
                link: 'https://xteam.bsscommerce.com/files/ansible-log/core-composer2.log',
                type: 'demom2'
            },
            {
                created_at: '2025-03-10 00:30:37',
                name: 'bsupport-7730',
                created_by: 'Đinh Văn Quanlkkkjlg',
                description: 'delete',
                link: 'https://xteam.bsscommerce.com/files/ansible-log/core-composer1.log',
                type: 'demom2'
            },
        ];
    },
    getDevsiteList() {
        return Promise.resolve(this.getData().filter(item => item.type === 'rdsm2'));
    },
    getDemositeList() {
        return Promise.resolve(this.getData().filter(item => item.type === 'demon2'));
    },
    getComposerList() {
        return Promise.resolve(this.getData().filter(item => item.type === 'composer'));
    },
    getPackageList() {
        return Promise.resolve(this.getData().filter(item => item.type === 'package'));
    }
}