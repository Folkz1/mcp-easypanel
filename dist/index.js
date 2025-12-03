#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, } from '@modelcontextprotocol/sdk/types.js';
import { EasypanelClient } from './client.js';
import { routes } from './routes.js';
// Get config from environment
const EASYPANEL_URL = process.env.EASYPANEL_URL;
const EASYPANEL_EMAIL = process.env.EASYPANEL_EMAIL;
const EASYPANEL_PASSWORD = process.env.EASYPANEL_PASSWORD;
if (!EASYPANEL_URL || !EASYPANEL_EMAIL || !EASYPANEL_PASSWORD) {
    console.error('Error: EASYPANEL_URL, EASYPANEL_EMAIL and EASYPANEL_PASSWORD environment variables are required');
    process.exit(1);
}
const client = new EasypanelClient({
    endpoint: EASYPANEL_URL,
    email: EASYPANEL_EMAIL,
    password: EASYPANEL_PASSWORD,
});
// Define all tools
const tools = [
    // === PROJECT TOOLS ===
    {
        name: 'list_projects',
        description: 'List all projects in Easypanel',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
    {
        name: 'list_projects_with_services',
        description: 'List all projects with their services in Easypanel',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
    {
        name: 'create_project',
        description: 'Create a new project in Easypanel',
        inputSchema: {
            type: 'object',
            properties: {
                name: {
                    type: 'string',
                    description: 'Project name (lowercase, no spaces)',
                },
            },
            required: ['name'],
        },
    },
    {
        name: 'destroy_project',
        description: 'Delete a project from Easypanel',
        inputSchema: {
            type: 'object',
            properties: {
                name: {
                    type: 'string',
                    description: 'Project name to delete',
                },
            },
            required: ['name'],
        },
    },
    {
        name: 'inspect_project',
        description: 'Get detailed information about a project',
        inputSchema: {
            type: 'object',
            properties: {
                name: {
                    type: 'string',
                    description: 'Project name',
                },
            },
            required: ['name'],
        },
    },
    // === SERVICE TOOLS ===
    {
        name: 'create_service',
        description: 'Create a new service in a project',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: {
                    type: 'string',
                    description: 'Project name',
                },
                serviceName: {
                    type: 'string',
                    description: 'Service name',
                },
                serviceType: {
                    type: 'string',
                    enum: ['app', 'mysql', 'mariadb', 'postgres', 'mongo', 'redis', 'minio'],
                    description: 'Type of service to create',
                },
            },
            required: ['projectName', 'serviceName', 'serviceType'],
        },
    },
    {
        name: 'deploy_service',
        description: 'Deploy/redeploy a service',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: {
                    type: 'string',
                    description: 'Project name',
                },
                serviceName: {
                    type: 'string',
                    description: 'Service name',
                },
                serviceType: {
                    type: 'string',
                    enum: ['app', 'mysql', 'mariadb', 'postgres', 'mongo', 'redis', 'minio'],
                    description: 'Type of service',
                    default: 'app',
                },
            },
            required: ['projectName', 'serviceName'],
        },
    },
    {
        name: 'destroy_service',
        description: 'Delete a service from a project',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: {
                    type: 'string',
                    description: 'Project name',
                },
                serviceName: {
                    type: 'string',
                    description: 'Service name',
                },
                serviceType: {
                    type: 'string',
                    enum: ['app', 'mysql', 'mariadb', 'postgres', 'mongo', 'redis', 'minio'],
                    description: 'Type of service',
                    default: 'app',
                },
            },
            required: ['projectName', 'serviceName'],
        },
    },
    {
        name: 'enable_service',
        description: 'Enable a disabled service',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: { type: 'string', description: 'Project name' },
                serviceName: { type: 'string', description: 'Service name' },
                serviceType: {
                    type: 'string',
                    enum: ['app', 'mysql', 'mariadb', 'postgres', 'mongo', 'redis', 'minio'],
                    default: 'app',
                },
            },
            required: ['projectName', 'serviceName'],
        },
    },
    {
        name: 'disable_service',
        description: 'Disable a service',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: { type: 'string', description: 'Project name' },
                serviceName: { type: 'string', description: 'Service name' },
                serviceType: {
                    type: 'string',
                    enum: ['app', 'mysql', 'mariadb', 'postgres', 'mongo', 'redis', 'minio'],
                    default: 'app',
                },
            },
            required: ['projectName', 'serviceName'],
        },
    },
    {
        name: 'inspect_service',
        description: 'Get detailed information about a service',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: { type: 'string', description: 'Project name' },
                serviceName: { type: 'string', description: 'Service name' },
                serviceType: {
                    type: 'string',
                    enum: ['app', 'mysql', 'mariadb', 'postgres', 'mongo', 'redis', 'minio'],
                    default: 'app',
                },
            },
            required: ['projectName', 'serviceName'],
        },
    },
    // === SERVICE CONFIGURATION TOOLS ===
    {
        name: 'update_service_env',
        description: 'Update environment variables for a service',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: { type: 'string', description: 'Project name' },
                serviceName: { type: 'string', description: 'Service name' },
                serviceType: { type: 'string', default: 'app' },
                env: {
                    type: 'string',
                    description: 'Environment variables in KEY=value format, one per line',
                },
            },
            required: ['projectName', 'serviceName', 'env'],
        },
    },
    {
        name: 'update_service_domains',
        description: 'Update domains for a service',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: { type: 'string', description: 'Project name' },
                serviceName: { type: 'string', description: 'Service name' },
                serviceType: { type: 'string', default: 'app' },
                domains: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            host: { type: 'string', description: 'Domain host' },
                        },
                    },
                    description: 'Array of domain objects with host property',
                },
            },
            required: ['projectName', 'serviceName', 'domains'],
        },
    },
    {
        name: 'update_service_source_image',
        description: 'Update service to use a Docker image',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: { type: 'string', description: 'Project name' },
                serviceName: { type: 'string', description: 'Service name' },
                serviceType: { type: 'string', default: 'app' },
                image: { type: 'string', description: 'Docker image (e.g., nginx:latest)' },
                username: { type: 'string', description: 'Registry username (optional)' },
                password: { type: 'string', description: 'Registry password (optional)' },
            },
            required: ['projectName', 'serviceName', 'image'],
        },
    },
    {
        name: 'update_service_source_github',
        description: 'Update service to deploy from GitHub',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: { type: 'string', description: 'Project name' },
                serviceName: { type: 'string', description: 'Service name' },
                serviceType: { type: 'string', default: 'app' },
                owner: { type: 'string', description: 'GitHub owner/organization' },
                repo: { type: 'string', description: 'Repository name' },
                ref: { type: 'string', description: 'Branch or tag', default: 'main' },
                path: { type: 'string', description: 'Path to Dockerfile', default: '/' },
            },
            required: ['projectName', 'serviceName', 'owner', 'repo'],
        },
    },
    {
        name: 'update_service_source_git',
        description: 'Update service to deploy from Git URL',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: { type: 'string', description: 'Project name' },
                serviceName: { type: 'string', description: 'Service name' },
                serviceType: { type: 'string', default: 'app' },
                url: { type: 'string', description: 'Git repository URL' },
                ref: { type: 'string', description: 'Branch or tag', default: 'main' },
                path: { type: 'string', description: 'Path to Dockerfile', default: '/' },
            },
            required: ['projectName', 'serviceName', 'url'],
        },
    },
    {
        name: 'update_service_resources',
        description: 'Update CPU and memory limits for a service',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: { type: 'string', description: 'Project name' },
                serviceName: { type: 'string', description: 'Service name' },
                serviceType: { type: 'string', default: 'app' },
                memoryLimit: { type: 'number', description: 'Memory limit in MB' },
                memoryReservation: { type: 'number', description: 'Memory reservation in MB' },
                cpuLimit: { type: 'number', description: 'CPU limit (e.g., 1.0 = 1 core)' },
                cpuReservation: { type: 'number', description: 'CPU reservation' },
            },
            required: ['projectName', 'serviceName'],
        },
    },
    {
        name: 'update_service_ports',
        description: 'Update exposed ports for a service',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: { type: 'string', description: 'Project name' },
                serviceName: { type: 'string', description: 'Service name' },
                serviceType: { type: 'string', default: 'app' },
                ports: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            published: { type: 'number', description: 'External port' },
                            target: { type: 'number', description: 'Container port' },
                            protocol: { type: 'string', enum: ['tcp', 'udp'], default: 'tcp' },
                        },
                    },
                },
            },
            required: ['projectName', 'serviceName', 'ports'],
        },
    },
    // === LOGS & MONITORING TOOLS ===
    {
        name: 'get_service_logs',
        description: 'Get logs from a service',
        inputSchema: {
            type: 'object',
            properties: {
                projectName: { type: 'string', description: 'Project name' },
                serviceName: { type: 'string', description: 'Service name' },
                lines: { type: 'number', description: 'Number of log lines', default: 100 },
            },
            required: ['projectName', 'serviceName'],
        },
    },
    {
        name: 'get_system_stats',
        description: 'Get system statistics (CPU, memory, disk)',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
    {
        name: 'get_monitor_data',
        description: 'Get monitoring data for all services',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
    // === SETTINGS TOOLS ===
    {
        name: 'get_server_ip',
        description: 'Get the server IP address',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
    {
        name: 'get_panel_domain',
        description: 'Get the Easypanel domain',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
    {
        name: 'set_panel_domain',
        description: 'Set the Easypanel domain',
        inputSchema: {
            type: 'object',
            properties: {
                domain: { type: 'string', description: 'New panel domain' },
            },
            required: ['domain'],
        },
    },
    {
        name: 'restart_easypanel',
        description: 'Restart the Easypanel service',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
    {
        name: 'restart_traefik',
        description: 'Restart the Traefik reverse proxy',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
    {
        name: 'prune_docker_images',
        description: 'Remove unused Docker images to free disk space',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
    {
        name: 'prune_docker_builder',
        description: 'Clean Docker build cache',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
    {
        name: 'get_user',
        description: 'Get current authenticated user info',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
];
// Tool handlers
async function handleTool(name, args) {
    switch (name) {
        // === PROJECTS ===
        case 'list_projects':
            return await client.get(routes.projects.list);
        case 'list_projects_with_services':
            return await client.get(routes.projects.listWithServices);
        case 'create_project':
            return await client.post(routes.projects.create, { name: args.name });
        case 'destroy_project':
            return await client.post(routes.projects.destroy, { name: args.name });
        case 'inspect_project':
            return await client.get(routes.projects.inspect, { projectName: args.name });
        // === SERVICES ===
        case 'create_service': {
            const serviceType = args.serviceType || 'app';
            return await client.post(routes.services(serviceType).create, {
                projectName: args.projectName,
                serviceName: args.serviceName,
                domains: [{ host: '$(EASYPANEL_DOMAIN)' }],
            });
        }
        case 'deploy_service': {
            const serviceType = args.serviceType || 'app';
            return await client.post(routes.services(serviceType).deploy, {
                projectName: args.projectName,
                serviceName: args.serviceName,
            });
        }
        case 'destroy_service': {
            const serviceType = args.serviceType || 'app';
            return await client.post(routes.services(serviceType).destroy, {
                projectName: args.projectName,
                serviceName: args.serviceName,
            });
        }
        case 'enable_service': {
            const serviceType = args.serviceType || 'app';
            return await client.post(routes.services(serviceType).enable, {
                projectName: args.projectName,
                serviceName: args.serviceName,
            });
        }
        case 'disable_service': {
            const serviceType = args.serviceType || 'app';
            return await client.post(routes.services(serviceType).disable, {
                projectName: args.projectName,
                serviceName: args.serviceName,
            });
        }
        case 'inspect_service': {
            const serviceType = args.serviceType || 'app';
            return await client.get(routes.services(serviceType).inspect, {
                projectName: args.projectName,
                serviceName: args.serviceName,
            });
        }
        // === SERVICE CONFIGURATION ===
        case 'update_service_env': {
            const serviceType = args.serviceType || 'app';
            return await client.post(routes.services(serviceType).updateEnv, {
                projectName: args.projectName,
                serviceName: args.serviceName,
                env: args.env,
            });
        }
        case 'update_service_domains': {
            const serviceType = args.serviceType || 'app';
            return await client.post(routes.services(serviceType).updateDomains, {
                projectName: args.projectName,
                serviceName: args.serviceName,
                domains: args.domains,
            });
        }
        case 'update_service_source_image': {
            const serviceType = args.serviceType || 'app';
            return await client.post(routes.services(serviceType).updateSourceImage, {
                projectName: args.projectName,
                serviceName: args.serviceName,
                image: args.image,
                username: args.username || '',
                password: args.password || '',
            });
        }
        case 'update_service_source_github': {
            const serviceType = args.serviceType || 'app';
            return await client.post(routes.services(serviceType).updateSourceGithub, {
                projectName: args.projectName,
                serviceName: args.serviceName,
                owner: args.owner,
                repo: args.repo,
                ref: args.ref || 'main',
                path: args.path || '/',
            });
        }
        case 'update_service_source_git': {
            const serviceType = args.serviceType || 'app';
            return await client.post(routes.services(serviceType).updateSourceGit, {
                projectName: args.projectName,
                serviceName: args.serviceName,
                url: args.url,
                ref: args.ref || 'main',
                path: args.path || '/',
            });
        }
        case 'update_service_resources': {
            const serviceType = args.serviceType || 'app';
            return await client.post(routes.services(serviceType).updateResources, {
                projectName: args.projectName,
                serviceName: args.serviceName,
                memoryLimit: args.memoryLimit,
                memoryReservation: args.memoryReservation,
                cpuLimit: args.cpuLimit,
                cpuReservation: args.cpuReservation,
            });
        }
        case 'update_service_ports': {
            const serviceType = args.serviceType || 'app';
            return await client.post(routes.services(serviceType).updatePorts, {
                projectName: args.projectName,
                serviceName: args.serviceName,
                ports: args.ports,
            });
        }
        // === LOGS & MONITORING ===
        case 'get_service_logs': {
            const service = `${args.projectName}_${args.serviceName}`;
            return await client.get(routes.logs.getServiceLogs, {
                service,
                lines: args.lines || 100,
            });
        }
        case 'get_system_stats':
            return await client.get(routes.monitor.getSystemStats);
        case 'get_monitor_data':
            return await client.get(routes.monitor.getMonitorTableData);
        // === SETTINGS ===
        case 'get_server_ip':
            return await client.get(routes.settings.getServerIp);
        case 'get_panel_domain':
            return await client.get(routes.settings.getPanelDomain);
        case 'set_panel_domain':
            return await client.post(routes.settings.setPanelDomain, {
                domain: args.domain,
            });
        case 'restart_easypanel':
            return await client.post(routes.settings.restartEasypanel, null);
        case 'restart_traefik':
            return await client.post(routes.settings.restartTraefik, null);
        case 'prune_docker_images':
            return await client.post(routes.settings.pruneDockerImages, null);
        case 'prune_docker_builder':
            return await client.post(routes.settings.pruneDockerBuilder, null);
        case 'get_user':
            return await client.get(routes.auth.getUser);
        default:
            throw new Error(`Unknown tool: ${name}`);
    }
}
// Create MCP Server
const server = new Server({
    name: 'easypanel-mcp-server',
    version: '1.0.0',
}, {
    capabilities: {
        tools: {},
    },
});
// Handle list tools request
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return { tools };
});
// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
        const result = await handleTool(name, args);
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(result, null, 2),
                },
            ],
        };
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return {
            content: [
                {
                    type: 'text',
                    text: `Error: ${errorMessage}`,
                },
            ],
            isError: true,
        };
    }
});
// Start server
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error('Easypanel MCP Server running on stdio');
}
main().catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
});
