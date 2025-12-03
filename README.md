# Easypanel MCP Server

MCP Server para gerenciar o Easypanel - crie projetos, serviços, faça deploys e monitore sua infraestrutura diretamente do Kiro.

## Funcionalidades

- **Projetos**: Criar, listar, inspecionar e deletar projetos
- **Serviços**: Criar, deploy, habilitar/desabilitar, configurar serviços (app, mysql, postgres, redis, etc.)
- **Configuração**: Atualizar variáveis de ambiente, domínios, portas, recursos
- **Deploy**: Deploy via Docker image, GitHub ou Git URL
- **Monitoramento**: Logs de serviços, estatísticas do sistema
- **Settings**: Gerenciar domínio do painel, reiniciar serviços, limpar Docker

## Instalação

```bash
cd easypanel-mcp-server
npm install
npm run build
```

## Configuração no Kiro

Adicione ao seu arquivo `.kiro/settings/mcp.json`:

```json
{
  "mcpServers": {
    "easypanel": {
      "command": "node",
      "args": ["C:/caminho/para/easypanel-mcp-server/dist/index.js"],
      "env": {
        "EASYPANEL_URL": "https://seu-easypanel.com",
        "EASYPANEL_EMAIL": "seu-email@exemplo.com",
        "EASYPANEL_PASSWORD": "sua-senha"
      }
    }
  }
}
```

## Configuração

Use as mesmas credenciais (email e senha) que você usa para fazer login no Easypanel.

## Tools Disponíveis

### Projetos
- `list_projects` - Lista todos os projetos
- `list_projects_with_services` - Lista projetos com seus serviços
- `create_project` - Cria um novo projeto
- `destroy_project` - Deleta um projeto
- `inspect_project` - Detalhes de um projeto

### Serviços
- `create_service` - Cria um serviço (app, mysql, postgres, redis, mongo, mariadb, minio)
- `deploy_service` - Faz deploy de um serviço
- `destroy_service` - Deleta um serviço
- `enable_service` - Habilita um serviço
- `disable_service` - Desabilita um serviço
- `inspect_service` - Detalhes de um serviço

### Configuração de Serviços
- `update_service_env` - Atualiza variáveis de ambiente
- `update_service_domains` - Configura domínios
- `update_service_source_image` - Deploy via Docker image
- `update_service_source_github` - Deploy via GitHub
- `update_service_source_git` - Deploy via Git URL
- `update_service_resources` - Configura CPU/memória
- `update_service_ports` - Configura portas expostas

### Logs & Monitoramento
- `get_service_logs` - Obtém logs de um serviço
- `get_system_stats` - Estatísticas do sistema (CPU, RAM, disco)
- `get_monitor_data` - Dados de monitoramento

### Settings
- `get_server_ip` - IP do servidor
- `get_panel_domain` - Domínio do painel
- `set_panel_domain` - Define domínio do painel
- `restart_easypanel` - Reinicia o Easypanel
- `restart_traefik` - Reinicia o Traefik
- `prune_docker_images` - Limpa imagens Docker não usadas
- `prune_docker_builder` - Limpa cache de build
- `get_user` - Info do usuário autenticado

## Exemplos de Uso

### Criar um projeto e serviço
```
"Crie um projeto chamado 'meu-app' no Easypanel"
"Adicione um serviço app chamado 'frontend' no projeto meu-app"
"Configure o serviço para usar a imagem nginx:latest"
"Faça o deploy do serviço"
```

### Monitorar
```
"Liste todos os projetos do Easypanel"
"Mostre os logs do serviço frontend do projeto meu-app"
"Qual o uso de CPU e memória do servidor?"
```

### Configurar
```
"Adicione a variável DATABASE_URL ao serviço backend"
"Configure o domínio app.meusite.com para o serviço frontend"
"Aumente a memória do serviço para 512MB"
```

## Licença

MIT
