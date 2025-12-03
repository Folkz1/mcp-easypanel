export declare const routes: {
    projects: {
        list: string;
        listWithServices: string;
        canCreate: string;
        inspect: string;
        create: string;
        destroy: string;
    };
    services: (type: string) => {
        create: string;
        inspect: string;
        destroy: string;
        deploy: string;
        disable: string;
        enable: string;
        refreshDeployToken: string;
        updateSourceGithub: string;
        updateSourceGit: string;
        updateSourceImage: string;
        updateBuild: string;
        updateEnv: string;
        updateDomains: string;
        updateRedirects: string;
        updateBasicAuth: string;
        updateMounts: string;
        updatePorts: string;
        updateResources: string;
    };
    logs: {
        getServiceLogs: string;
    };
    monitor: {
        getAdvancedStats: string;
        getSystemStats: string;
        getDockerTaskStats: string;
        getMonitorTableData: string;
        getServiceStats: string;
    };
    auth: {
        getUser: string;
        logout: string;
        login: string;
    };
    settings: {
        restartEasypanel: string;
        getServerIp: string;
        refreshServerIp: string;
        getGithubToken: string;
        setGithubToken: string;
        getPanelDomain: string;
        setPanelDomain: string;
        getLetsEncryptEmail: string;
        setLetsEncryptEmail: string;
        getTraefikCustomConfig: string;
        updateTraefikCustomConfig: string;
        restartTraefik: string;
        pruneDockerImages: string;
        pruneDockerBuilder: string;
        setDockerPruneDaily: string;
        changeCredentials: string;
    };
};
