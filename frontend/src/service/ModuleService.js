export const ModuleService = {
    getData() {
        return [
            { name: 'Company Account'},
            { name: 'Company Account2'},
            { name: 'Company Account3'},
            { name: 'Company Account4'},
            { name: 'Company Account5'},
            { name: 'Company Account6'},
            { name: 'Company Account7'},
            { name: 'Company Account8'},
            { name: 'Company Account9Company Account9Company Account9Company Account9'},
        ];
    },
    
    getModules() {
        return Promise.resolve(this.getData());
    }
}