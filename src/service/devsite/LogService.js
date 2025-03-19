export const LogService = {
    getData() {
        return [
            {
                created_at: '2025-03-10 00:20:37',
                name: 'bsupport-7730',
                created_by: 'Đinh Vgfnfnfgăn Quang',
                description: 'update',
                link: 'https://xteam.bsscommerce.com/files/ansible-log/core-composer.log'
            },
            {
                created_at: '2025-03-10 00:10:37',
                name: 'bsupport-7730',
                created_by: 'Đinh Văn Qfmfgmuang',
                description: 'update',
                link: 'https://xteam.bsscommerce.com/files/ansible-log/core-composer3.log'
            },
            {
                created_at: '2025-03-10 00:00:37',
                name: 'bsupport-7730',
                created_by: 'Đinh Văn Quafgnfgnfng',
                description: 'create',
                link: 'https://xteam.bsscommerce.com/files/ansible-log/core-composer2.log'
            },
            {
                created_at: '2025-03-10 00:30:37',
                name: 'bsupport-7730',
                created_by: 'Đinh Văn Quanlkkkjlg',
                description: 'delete',
                link: 'https://xteam.bsscommerce.com/files/ansible-log/core-composer1.log'
            },
        ];
    },
    
    getListDevsites() {
        return Promise.resolve(this.getData());
    }
}