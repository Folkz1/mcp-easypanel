// Easypanel tRPC API Routes
export const routes = {
    // Projects
    projects: {
        list: '/api/trpc/projects.listProjects',
        listWithServices: '/api/trpc/projects.listProjectsAndServices',
        canCreate: '/api/trpc/projects.canCreateProject',
        inspect: '/api/trpc/projects.inspectProject',
        create: '/api/trpc/projects.createProject',
        destroy: '/api/trpc/projects.destroyProject',
    },
    // Services (dynamic by type)
    services: (type) => ({
        create: `/api/trpc/services.${type}.createService`,
        inspect: `/api/trpc/services.${type}.inspectService`,
        destroy: `/api/trpc/services.${type}.destroyService`,
        deploy: `/api/trpc/services.${type}.deployService`,
        disable: `/api/trpc/services.${type}.disableService`,
        enable: `/api/trpc/services.${type}.enableService`,
        refreshDeployToken: `/api/trpc/services.${type}.refreshDeployToken`,
        updateSourceGithub: `/api/trpc/services.${type}.updateSourceGithub`,
        updateSourceGit: `/api/trpc/services.${type}.updateSourceGit`,
        updateSourceImage: `/api/trpc/services.${type}.updateSourceImage`,
        updateBuild: `/api/trpc/services.${type}.updateBuild`,
        updateEnv: `/api/trpc/services.${type}.updateEnv`,
        updateDomains: `/api/trpc/services.${type}.updateDomains`,
        updateRedirects: `/api/trpc/services.${type}.updateRedirects`,
        updateBasicAuth: `/api/trpc/services.${type}.updateBasicAuth`,
        updateMounts: `/api/trpc/services.${type}.updateMounts`,
        updatePorts: `/api/trpc/services.${type}.updatePorts`,
        updateResources: `/api/trpc/services.${type}.updateResources`,
    }),
    // Logs
    logs: {
        getServiceLogs: '/api/trpc/logs.getServiceLogs',
    },
    // Monitor
    monitor: {
        getAdvancedStats: '/api/trpc/monitor.getAdvancedStats',
        getSystemStats: '/api/trpc/monitor.getSystemStats',
        getDockerTaskStats: '/api/trpc/monitor.getDockerTaskStats',
        getMonitorTableData: '/api/trpc/monitor.getMonitorTableData',
        getServiceStats: '/api/trpc/monitor.getServiceStats',
    },
    // Auth
    auth: {
        getUser: '/api/trpc/auth.getUser',
        logout: '/api/trpc/auth.logout',
        login: '/api/trpc/auth.login',
    },
    // Settings
    settings: {
        restartEasypanel: '/api/trpc/settings.restartEasypanel',
        getServerIp: '/api/trpc/settings.getServerIp',
        refreshServerIp: '/api/trpc/settings.refreshServerIp',
        getGithubToken: '/api/trpc/settings.getGithubToken',
        setGithubToken: '/api/trpc/settings.setGithubToken',
        getPanelDomain: '/api/trpc/settings.getPanelDomain',
        setPanelDomain: '/api/trpc/settings.setPanelDomain',
        getLetsEncryptEmail: '/api/trpc/settings.getLetsEncryptEmail',
        setLetsEncryptEmail: '/api/trpc/settings.setLetsEncryptEmail',
        getTraefikCustomConfig: '/api/trpc/settings.getTraefikCustomConfig',
        updateTraefikCustomConfig: '/api/trpc/settings.updateTraefikCustomConfig',
        restartTraefik: '/api/trpc/settings.restartTraefik',
        pruneDockerImages: '/api/trpc/settings.pruneDockerImages',
        pruneDockerBuilder: '/api/trpc/settings.pruneDockerBuilder',
        setDockerPruneDaily: '/api/trpc/settings.setPruneDockerDaily',
        changeCredentials: '/api/trpc/settings.changeCredentials',
    },
};
