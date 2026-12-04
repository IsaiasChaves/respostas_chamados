    let currentSystem = 'sei';
    let currentModel = '';

    /* ===================== MODO NOTURNO ===================== */
    function applyTheme() {
        const saved = localStorage.getItem('tema') || 'dark'; // modo escuro é o padrão
        document.documentElement.setAttribute('data-theme', saved);
        updateThemeButton(saved);
    }

    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('tema', next);
        updateThemeButton(next);
    }

    function updateThemeButton(theme) {
        const icon = document.getElementById('theme-icon');
        const label = document.getElementById('theme-label');
        if (theme === 'dark') {
            icon.textContent = '☀️';
            label.textContent = 'Modo Claro';
        } else {
            icon.textContent = '🌙';
            label.textContent = 'Modo Escuro';
        }
    }



    /* ===================== MENU MOBILE ===================== */
    function toggleMenu() {
        const nav = document.querySelector('nav');
        const overlay = document.getElementById('menu-overlay');
        const isOpen = nav.classList.contains('open');
        
        if(isOpen) {
            closeMenu();
        } else {
            nav.classList.add('open');
            overlay.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeMenu() {
        const nav = document.querySelector('nav');
        const overlay = document.getElementById('menu-overlay');
        nav.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    function toggleSubmenu(event, submenuId) {
        event.stopPropagation();
        const submenu = document.getElementById(submenuId);
        if (!submenu) return;
        const submenuItems = document.querySelectorAll('.submenu-item');
        submenuItems.forEach(item => item.classList.toggle('hidden'));
    }

    // Fechar menu ao clicar em um botão
    document.addEventListener('DOMContentLoaded', function() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                // Aguarda o showSystem ser executado (onclick do HTML)
                // antes de fechar o menu
                setTimeout(closeMenu, 100);
            });
        });
    });
    /* ======================================================== */

    const database = {
        sei: {
            criacao: { 
                inputs: ['Dados do Usuário'], 
                placeholder: "Ex: elis.asandra / SEC\tSEC - SECSINC / SEC\tBásico",
                fn: (v) => `Prezado(a),\n\nUsuário(s) cadastrado(s) conforme solicitado.\n\n${v[0]}\nSenha: é a mesma de acesso ao webmail, internet.\n\nEstamos à disposição para quaisquer dúvidas ou informações adicionais.` 
            },
            lotacao: { 
                inputs: ['Dados'], 
                placeholder: "Ex: salve.engano / SEC\tSEC - SECSINC / SEC\tBásico",
                fn: (v) => `Prezado(a),\n\nSua solicitação foi atendida.\n${v[0]}\n\nEstamos à disposição para quaisquer dúvidas ou informações adicionais.` 
            },
            desligamento: { inputs: [], fn: () => `Prezado(a),\n\nSua solicitação foi atendida. As permissões de acesso SEI, expiram hoje, às 23h59.\n\nEstamos à disposição para quaisquer dúvidas ou informações adicionais.` },
            reabertura: { 
                inputs: ['Dados'], 
                placeholder: "Ex: traumatismo.ucraniano / SEC\tSEC - SECSINC / SEC\tReabreProcesso",
                fn: (v) => `Prezado(a),\n\nPermissão de reabertura de processo concedida para o último usuário a finalizar o processo.\nPermissão ativa até o próximo dia útil às 23h59, caso o usuário não efetue a reabertura no prazo, por favor abrir outro chamado solicitando liberação novamente.\n\n${v[0]}\n\n1 - Sair do SEI e entrar novamente;\n2 - Pesquisar o processo informado;\n3 - Clicar no ícone "Reabrir processo" que está localizado ao lado do ícone de "anotações".` 
            },
            desanexar: { 
                inputs: ['Dados'], 
                placeholder: "Ex: eitu.deoculos / SEC\tSEC - SECSINC / SEC\tDesanexaProcesso",
                fn: (v) => `Prezado(a),\n\nPermissão ativa até o próximo dia útil às 23h59, caso o usuário não efetue a desanexação no prazo, por favor abrir outro chamado solicitando liberação novamente.\n\n${v[0]}\n\nPROCEDIMENTOS PARA DESANEXAÇÃO:\n\n1 - Sair do SEI e entrar novamente;\n2 - Pesquisar o processo principal informado;\n3 - Clicar no processo anexado;\n4 - Clicar no ícone "desanexar processo" , que está localizado ao lado do ícone de "Ciência";\n5 - Expor o motivo e clicar em salvar.` 
            },
            restrito: { inputs: [], fn: () => `Prezado(a),\n\nO processo informado encontra-se restrito. Por favor, anexar o print do andamento do processo para continuidade do atendimento.\n\nProcedimentos:\n1 - Consultar o processo\n2 - Clicar no botão "consultar andamento"` },
            sem_resposta: { inputs: [], fn: () => `Prezado(a),\n\nDevido à falta de retorno, estamos finalizando este chamado.\n\nCaso necessite prosseguir, por favor, faça uma nova solicitação.` },
			solicitacao: { inputs: [], fn: () => `Prezado(a),\n\nSua solicitação foi atendida.\n\nEstamos à disposição para quaisquer dúvidas ou informações adicionais.`  
            },
            criacao_estrutura: { inputs: [], fn: () => `Prezado(a),\n\nPara a criação, alteração ou atualização de estruturas/unidades nos sistemas GRP, eTurmalina e SEI, deverá ser encaminhado processo SEI à unidade ITAC/PRES, instruído com Ofício assinado pelo titular da pasta (Secretário de Estado, Presidente ou autoridade máxima do órgão ou entidade) e com a documentação prevista na Instrução Normativa SEAD nº 25, de 5 de dezembro de 2023:\n\nOfício de solicitação;\nDecreto, Portaria ou Ata que formalize a alteração;\nOrganograma visual da estrutura (quando disponível);

\nPlanilha De/Para, contendo o mapeamento das alterações de unidades e estruturas.\n\nAs solicitações que impliquem criação, alteração ou atualização de estruturas/unidades nos sistemas corporativos somente serão analisadas quando encaminhadas na forma acima.

As solicitações registradas por meio do Sistema de Chamados destinam-se exclusivamente a atendimentos de baixa complexidade, tais como liberação ou revogação de acesso aos sistemas, criação e atualização de cadastro de usuários, redefinição de senha, vinculação de usuários a unidades, ajustes cadastrais e demais demandas operacionais que não envolvam alterações na estrutura organizacional.\n\nPermanecemos à disposição para eventuais esclarecimentos.` },
            assinatura_terceirizados: { inputs: [], fn: () => `Prezado(a),

Verificamos que o(a) servidor(a) mencionado(a) possui cadastro ativo na condição de terceirizado(a).

Informamos que, conforme as regras de acesso vigentes, apenas servidores efetivos e ocupantes de cargos comissionados podem ser vinculados a unidades com permissão para assinatura de documentos.

Caso haja necessidade de conceder acesso à unidade em questão sem a permissão de assinatura, solicitamos a gentileza de nos informar para que possamos adotar as providências necessárias.

Permanecemos à disposição para quaisquer esclarecimentos adicionais.` },
            senha_servidor: { inputs: [], fn: () => `Prezado(a),

Informo que a redefinição de senha de servidores efetivos e comissionados é realizada diretamente pelo setor de Recursos Humanos (RH) do respectivo órgão de lotação do servidor.

O suporte técnico realiza a redefinição de senha apenas para servidores terceirizados. Excepcionalmente, poderão ser analisados casos envolvendo servidores efetivos ou comissionados quando houver indícios de falha sistêmica, devidamente comprovados por meio de evidências (prints de tela, mensagens de erro, entre outros) e mediante autorização do servidor envolvido.

Permanecemos à disposição para quaisquer esclarecimentos adicionais.` },
            acesso_chamados: { inputs: [], fn: () => `Prezado(a),

Em atenção à solicitação apresentada, informo que a concessão de acesso ao Sistema de Chamados e Demandas para abertura de solicitações deverá ser requerida por meio de Ofício encaminhado em processo SEI, acompanhado da Portaria Específica de designação do servidor, publicada no Diário Oficial do Estado, conforme disposto no art. 9º, § 1º, da Instrução Normativa SEAD nº 8, de 17 de fevereiro de 2023.

Ressalta-se que o servidor designado deverá ocupar cargo efetivo ou Cargo em Comissão (CAS), observados os critérios estabelecidos na referida norma.

Após o encaminhamento da documentação pertinente, a solicitação será analisada para as providências cabíveis.

Permanecemos à disposição para quaisquer esclarecimentos adicionais.` },
            criacao_documento: { inputs: [], fn: () => `Prezado(a),

Informamos que a criação de novos Tipos de Documento no SEI deve observar os padrões e diretrizes da Redação Oficial e da padronização documental institucional.

Esclarecemos que documentos oficiais já existentes no sistema, tais como Ofício, Despacho, Memorando e demais expedientes administrativos, não se caracterizam como modelos passíveis de criação como novos Tipos de Documento, uma vez que possuem estrutura, finalidade e formatação padronizadas conforme as normas de comunicação oficial vigentes.

A criação de novos Tipos de Documento é recomendada apenas para documentos específicos que demandem estrutura própria e padronização diferenciada, tais como:

Formulários;
Requerimentos específicos;
Fichas;
Checklists;
Termos;
Declarações;
Outros documentos operacionais com características próprias.

Destacamos, ainda, que muitos documentos de uso recorrente podem ser padronizados pelos próprios usuários por meio da funcionalidade Texto Padrão do SEI, proporcionando maior agilidade, uniformidade e eficiência na elaboração dos documentos institucionais, sem a necessidade de criação de novos tipos documentais.

Por fim, informamos que todas as solicitações de criação de novos Tipos de Documento serão analisadas quanto à sua finalidade, necessidade institucional, aderência às normas vigentes e conformidade com as diretrizes da Redação Oficial.

Permanecemos à disposição para eventuais esclarecimentos.` },
            modelo_documento: { inputs: [], fn: () => `Prezado(a),

Para dar prosseguimento à sua solicitação, solicitamos o encaminhamento do modelo desejado nos formatos .DOCX (Microsoft Word) ou HTML, contendo todas as informações, formatações e ajustes necessários.

Ressaltamos que a elaboração e a adequação do conteúdo do modelo são de responsabilidade da unidade solicitante, cabendo à equipe técnica apenas a parametrização e disponibilização do documento no sistema.

Informamos ainda que a inclusão ou alteração do modelo no SEI será realizada após a validação prévia pelo usuário no ambiente de testes (SEI Treinar), mediante o recebimento do arquivo devidamente revisado e aprovado pela área demandante.

Permanecemos no aguardo do envio da documentação para dar continuidade ao atendimento da solicitação.` },
            unidade: { inputs: [], fn: () => `Prezado(a),\n\nInformo que o(a) servidor(a) informado(a) já possui acesso com permissão de assinatura (Básico) em outra unidade.\n\nPara a concessão de assinatura em mais de um setor (unidade), é necessário anexar, no chamado, cópia da Portaria publicada no Diário Oficial, de forma explícita, citando "cumulativamente" ou "sem prejuízo das demais funções".\n\nCaso não haja Portaria, recomendamos a utilização da funcionalidade "Bloco de Assinatura", disponibilizada no SEI.\n\nPermanecemos à disposição para quaisquer esclarecimentos.` },
            planilha: { inputs: [], fn: () => `Prezado(a),\n\nPara cadastro e acesso ao SEI, é necessário anexar a planilha de cadastro devidamente preenchida com os dados do(a) servidor(a).` },
            abertura_bd: { 
                inputs: ['Chamado nº', 'Tipo de Relatório', 'Órgão/Unidade/Usuário'], 
                fn: (v) => `Em atenção ao chamado nº ${v[0]}, que solicita relatório ${v[1]} ${v[2]}.` 
            },
            demanda_user: { 
                inputs: [], 
                fn: () => `Prezado,\n\nPara atender à sua solicitação, foi necessária a abertura de uma demanda junto ao setor de Infraestrutura e Banco de Dados, com previsão de conclusão em até 7 dias úteis.\nApós a finalização, os relatórios serão anexados a este chamado.\n\nFicamos à disposição para quaisquer esclarecimentos.` 
            },
            lgpd_externo: { inputs: [], fn: () => `Prezado(a),

Informamos que, para a realização do cadastro como Usuário Externo no SEI/AC, é obrigatória a apresentação da documentação prevista no procedimento de credenciamento, incluindo a selfie segurando o documento oficial de identificação.

Essa exigência tem como finalidade confirmar a identidade do solicitante e garantir a segurança do processo de credenciamento, prevenindo o uso indevido de dados por terceiros.

Conforme as normas que regulamentam o Sistema Eletrônico de Informações do Estado do Acre, o cadastro como Usuário Externo implica a aceitação das disposições estabelecidas no Decreto nº 8.478, de 10 de fevereiro de 2018, e na Instrução Normativa Conjunta SGA/CGE nº 001, de 22 de fevereiro de 2018. Além disso, o usuário assume a responsabilidade pelo uso da assinatura eletrônica na modalidade cadastrada (login e senha), respondendo civil, penal e administrativamente pelas ações realizadas em seu acesso.

Dessa forma, não é possível efetuar o cadastro sem o envio da selfie segurando o documento de identificação, por se tratar de um requisito obrigatório do procedimento de credenciamento.

Permanecemos à disposição para quaisquer esclarecimentos.` }
        },
        eturmalina: {
            criacao_acesso: { inputs: [], fn: () => `Prezado(a),\n\nO acesso ao sistema eTurmalina foi concedido.\n\nUsuário: CPF do servidor sem pontos ou traço.\nSenha: CPF do servidor sem pontos ou traço.\n\nO próprio sistema orientará o usuário quanto à troca de senha no primeiro acesso.\n\nLink de acesso: https://sigrh.ac.gov.br/eturmalina` },
            reset_senha: { inputs: [], fn: () => `Prezado(a),\n\nInformo que foi realizado o reset de senha do acesso ao sistema eTurmalina.\n\nUsuário: CPF do servidor sem pontos ou traço.\nSenha: CPF do servidor sem pontos ou traço.\n\nO próprio sistema orientará o usuário quanto à troca de senha no primeiro acesso após o reset.\nLink de acesso: https://sigrh.ac.gov.br/eturmalina` },
            reset_autorizacao: { inputs: [], fn: () => `Prezado(a),

Solicito, por gentileza, autorização para a realização de uma nova redefinição de senha, a fim de possibilitar a execução de testes de acesso e a verificação do funcionamento da conta.

Permaneço à disposição para quaisquer esclarecimentos.` },
            acesso_contracheque: { inputs: ['Usuário', 'Senha'], fn: (v) => `Prezado(a),\n\nInformamos que sua solicitação foi atendida e o acesso ao sistema de Contracheque foi restabelecido.\n\nDados de acesso:\n\nUsuário: ${v[0]}\nSenha provisória: ${v[1]}\n\nImportante: A senha provisória deve ser digitada manualmente. Recomendamos não utilizar os recursos de copiar e colar durante o primeiro acesso.\n\nApós o login, o(a) servidor(a) deverá acessar o portal (https://minhaconta.ac.gov.br/) para realizar a alteração da senha provisória e definir uma nova senha de sua preferência.\n\nEm caso de dúvidas ou necessidade de suporte adicional, permanecemos à disposição.` },
            correcao_lotacao: { inputs: [], fn: () => `Prezado(a),\n\nInformamos que foi identificado que a inconsistência nos acessos aos sistemas Contracheque e PontoWeb decorre de divergências nas lotações cadastradas no sistema e-Turmalina.\n\nA regularização da situação depende da atualização das lotações pelo setor de Recursos Humanos (RH) do respectivo órgão. Após a conclusão das correções cadastrais no sistema e-Turmalina, deverá ser aberto um processo para ITAC - PRES informando que as lotações foram regularizadas, para que seja realizada a atualização geral dos sistemas e, consequentemente, a normalização dos acessos.\n\nEnquanto a regularização não for concluída, caso o servidor necessite de informações financeiras mensais ou anuais, orientamos que procure o setor de Recursos Humanos (RH) de seu órgão, onde poderá ser emitida a respectiva ficha financeira.\n\nCaso seja identificada a inexistência da unidade administrativa no sistema e-Turmalina, deverá ser instaurado processo no SEI, por meio de ofício, solicitando sua criação. O processo deverá ser encaminhado à unidade ITAC - PRES, acompanhado da portaria publicada no Diário Oficial do Estado que comprove a criação ou alteração da estrutura organizacional do órgão e a vinculação da unidade à sua estrutura administrativa.\n\nPermanecemos à disposição para prestar os esclarecimentos que se fizerem necessários.` },
            abaco: { inputs: ['Número do Chamado'], fn: (v) => `Prezado(a),\n\nInformo que foi aberto chamado junto à empresa Ábaco (${v[0]}). Assim que obtivermos um retorno, entraremos em contato.` },
            solicitacao: { inputs: [], fn: () => `Prezado(a),\n\nSua solicitação foi atendida.\n\nEstamos à disposição para quaisquer dúvidas ou informações adicionais.` }
        },
        integracao: {
            criacao_email: { inputs: ['Login', 'Senha Provisória'], fn: (v) => `Prezado(a),\n\nUsuário(s) cadastrado(s) conforme solicitado.\n\nLogin: ${v[0]}\nSenha Provisória: ${v[1]}\nO servidor(a) deve acessar o https://minhaconta.ac.gov.br/ para realizar a alteração de sua senha.\nUsar a senha provisória de forma escrita (não copiar e colar)\n\nEstamos à disposição para quaisquer dúvidas ou informações adicionais.` },
            reset_senha: { inputs: ['Usuário', 'Senha Provisória'], fn: (v) => `Prezado(a),\n\nSenha do servidor(a) redefinida!\nUsuário: ${v[0]}\nUsar a senha provisória de forma escrita (não copiar e colar): ${v[1]}\nO servidor(a) deve acessar o https://minhaconta.ac.gov.br/ para realizar a alteração de sua senha.` },
            alteracao_nivel: { inputs: ['Usuário'], fn: (v) => `Prezado(a),\n\nInformamos que a alteração do nível de acesso foi devidamente processada e concluída.\nUsuário: ${v[0]}\n\nAproveitamos a oportunidade para reforçar as diretrizes de segurança da informação quanto ao uso de ferramentas de terceiros para fins institucionais:\n\n- Monitoramento e Privacidade: A autorização de sessões em navegadores expõe o conteúdo das mensagens a softwares instalados na máquina. Caso o computador esteja comprometido por malwares (softwares espiões), as conversas podem ser armazenadas sem a necessidade de interação do usuário.\n\n- Encerramento de Sessões: Ressaltamos que o fechamento do navegador não encerra a sessão do WhatsApp Web. É obrigatório que o usuário finalize a conexão através das configurações do aplicativo no celular para evitar que terceiros acessem a conta indevidamente.` }
        },
        grp: {
            criacao_acesso: { 
                inputs: ['Usuário'], 
                placeholder: "Ex: quarenta e lá vai pancada",
                fn: (v) => `Prezado(a),\n\nInformamos que o cadastro da servidor(a) foi realizado com sucesso, conforme solicitado.\n\nDados de acesso:\n\nUsuário(s):\n${v[0]}\nSenha inicial: 123\n\nO usuário(a) foi vinculado(a) ao módulo Almoxarifado, com o perfil de Requisitante.\n\nSolicitamos que o acesso seja realizado utilizando as credenciais acima. Conforme as políticas de segurança do sistema, será necessário realizar a alteração da senha após o primeiro acesso.\n\nPermanecemos à disposição para quaisquer esclarecimentos ou solicitações adicionais.\n\nAtenciosamente,\n\nSuporte GRP`
            },
            reset_senha: { 
                inputs: ['Usuário'], 
                placeholder: "Ex: R-HIV",
                fn: (v) => `Prezado(a),\n\nInformamos que a redefinição da senha do servidor(a) foi realizada com sucesso, conforme solicitado.\n\nDados de acesso:\n\nUsuário(s):\n${v[0]}\nSenha inicial: 123\n\nSolicitamos que o acesso seja realizado utilizando as credenciais acima. Conforme as políticas de segurança do sistema, será necessário realizar a alteração da senha após o primeiro acesso.\n\nPermanecemos à disposição para quaisquer esclarecimentos ou solicitações adicionais.\n\nAtenciosamente,\n\nSuporte GRP`
            },
            resumida: { 
                inputs: ['Usuário'], 
                placeholder: "Ex: T-Croks",
                fn: (v) => `Prezado(a),\nSua solicitação foi atendida.\n\nUsuário(s): \n${v[0]}\nSenha: 123\n\nFicamos à disposição para quaisquer esclarecimentos.`
            },
            anulacao_empenho: {
                inputs: [],
                fn: () => `Prezados,\n\nInformamos que a solicitação foi atendida e que o procedimento de anulação do empenho foi realizado.\n\nPermanecemos à disposição para eventuais dúvidas ou solicitações adicionais.\n\nAtenciosamente,\nSuporte GRP`
            },
            chamado_link: {
                noGreeting: true, // não recebe a saudação automática
                inputs: ['Serviço Executado','Referência','Servidor','UG'],
                fn: (v) => `ATENDIMENTO REALIZADO\n\nServiço Executado: ${v[0]}\nReferência: Chamado Interno da SEAD nº ${v[1]}\nServidor: ${v[2]}\nUG: ${v[3]}\nSituação: Atendimento realizado conforme solicitado.`
            }
        }, 
            // Novo modelo: Chamado Link (GRP)
            // Formato solicitado:
            // ATENDIMENTO REALIZADO
            // Serviço Executado: (opção)
            // Referência: Chamado Interno da SEAD nº (input)
            // Servidor: (input)
            // UG: (input)
            // Situação: Atendimento realizado conforme solicitado.
        
            // Definição do modelo
            // Nota: inputs são usados apenas para manter compatibilidade com a renderização padrão;
            // a criação dos campos é feita no selectModel quando identificado o modelo.
        
            // adiciona em grp abaixo (mantemos a estrutura para busca)
        
            // o objeto real é inserido dentro do objeto 'grp' para evitar redefinição, então:
        
            // (inserido na definição existente do banco de dados 'grp' acima)
        vpn: {
            acesso_vpn: { 
                inputs: ['Usuário'], 
                fn: (v) => `Prezado(a),\n\nCriado o acesso a VPN conforme o solicitado.\n\nUsuário: ${v[0]}\nSenha: Mesma utilizada no SEI, webmail e internet.\n\nSiga as orientações do manual em anexo para a configuração.` 
            }
        
        },
        compras: {
            criacao_compras: { 
                inputs: ['Usuário'], 
                placeholder: "Ex: que mal lhe pergunte",
                checkboxes: ['Solicitante', 'Servidor', 'Gestor de Compras', 'Ordenador', 'Jurídico de Compras', 'Controle Interno', 'Financeiro', 'SEPLAN'],
                fn: (v, checkedTypes) => {
                    let tiposTexto = '';
                    if(checkedTypes && checkedTypes.length > 0) {
                        tiposTexto = '\n\nTipos de cadastro criados:\n' + checkedTypes.map(tipo => '• ' + tipo).join('\n');
                    }
                    return `Prezado(a),\n\nCriado o acesso ao Sistema de Compras conforme o solicitado.\n\nUsuário: ${v[0]}\nSenha: Mesma utilizada no SEI, webmail e internet.${tiposTexto}\n\nSiga as orientações do manual em anexo para a configuração.`;
                }
            },
            solicitacao: { 
                inputs: ['Usuário'], 
                placeholder: "Ex: que mal lhe pergunte",
                fn: (v) => `Prezado(a),\n\nCriado o acesso ao Sistema de Compras conforme o solicitado.\n\nUsuário: ${v[0]}\nSenha: Mesma utilizada no SEI, webmail e internet.\n\nSiga as orientações do manual em anexo para a configuração.` 
            }
        
        },
    

    };


    function toggleLink(btn) {
        const isOpen = btn.classList.contains('open');
        document.querySelectorAll('.model-btn').forEach(b => b.classList.remove('open'));
        if (!isOpen) btn.classList.add('open');
    }

    function copyLink(url) {
        navigator.clipboard.writeText(url);
        const st = document.getElementById('status');
        st.innerText = "Link copiado!";
        setTimeout(() => st.innerText = "", 2000);
    }

    function showSystem(sys) {
        if (sys === 'admin' && !canAccessAdmin()) sys = 'sei';
        if (sys === 'admin' && database[currentSystem]) { adminLastSystem = currentSystem; adminLastModel = currentModel; }
        currentSystem = sys;
        currentModel = '';
        const titles = { 
            sei: 'SEI - Sistema Eletrônico de Informações', 
            eturmalina: 'e-Turmalina', 
            integracao: 'Integração', 
            grp: 'GRP', 
            vpn: 'VPN - Acesso Remoto',
            compras: 'Sistema de Compras AC',
            documentos: 'Documentos e Modelos',
            utilidades: 'Utilidades e Links Importantes',
            notas: 'Bloco de Notas Pessoal',
            historico: 'Histórico (últimos 90 dias)',
            admin: 'Administração'
        };
        document.getElementById('system-title').innerText = titles[sys];
        document.querySelectorAll('.tab-btn, #btn-admin').forEach(b => b.classList.remove('active'));
        document.getElementById(`btn-${sys}`).classList.add('active');

        document.querySelectorAll('.model-selector, #notas-models, #historico-models, #admin-models').forEach(div => div.classList.add('hidden'));
        const target = document.getElementById(`${sys}-models`);
        if(target) target.classList.remove('hidden');
        if (sys === 'historico') loadHistory(true);
        if (sys === 'admin') openAdminPanel();
        if (sys !== 'notas') flushNotesNow(); // ao sair do bloco de notas, salva na hora

        const workspace = document.getElementById('workspace-area');
        if (['notas', 'documentos', 'utilidades', 'historico', 'admin'].includes(sys)) {
            workspace.classList.add('hidden');
        } else {
            workspace.classList.remove('hidden');
        }

        document.getElementById('input-area').classList.add('hidden');
        document.getElementById('preview').value = "";

        // Auto-seleciona o primeiro modelo do sistema
        if (!['notas', 'documentos', 'utilidades', 'historico', 'admin'].includes(sys)) {
            setTimeout(() => {
                const firstModelBtn = document.querySelector(`#${sys}-models .model-btn`);
                if (firstModelBtn) {
                    firstModelBtn.click();
                }
            }, 0);
        }
    }

    function selectModel(sys, mod, btn) {
        if (['utilidades', 'documentos', 'notas', 'admin'].includes(sys)) return;
        currentModel = mod;
        const config = database[sys][mod];
        document.querySelectorAll('.model-btn').forEach(b => b.classList.remove('active'));
        if (btn && btn.classList) {
            btn.classList.add('active');
        } else {
            // fallback: tentar localizar o botão pelo atributo onclick
            const modelBtns = document.querySelectorAll(`#${sys}-models .model-btn`);
            for (const b of modelBtns) {
                const attr = b.getAttribute('onclick') || '';
                if (attr.includes(`'${mod}'`) || attr.includes(`\"${mod}\"`)) { b.classList.add('active'); break; }
            }
        }
        const container = document.getElementById('fields-container');
        container.innerHTML = '';

        // Tratamento especial para modelo 'chamado_link' do GRP
        if (sys === 'grp' && mod === 'chamado_link') {
            document.getElementById('input-area').classList.remove('hidden');
            // Serviço Executado (select)
            const label0 = document.createElement('label');
            label0.innerText = 'Serviço Executado:';
            container.appendChild(label0);
            const select = document.createElement('select');
            select.className = 'input-text';
            select.id = 'input-0';
            ['Redefinição de Senha','Criação de Acesso','Dúvidas','Apoio Técnico'].forEach(opt => {
                const o = document.createElement('option');
                o.value = opt;
                o.innerText = opt;
                select.appendChild(o);
            });
            select.onchange = updatePreview;
            container.appendChild(select);

            // Referência: Chamado Interno
            container.innerHTML += `<label>Referência: Chamado Interno da SEAD nº</label><input type="text" class="input-text" id="input-1" oninput="updatePreview()">`;

            // Servidor
            container.innerHTML += `<label>Servidor:</label><input type="text" class="input-text" id="input-2" oninput="updatePreview()">`;

            // UG com datalist
            container.innerHTML += `<label>UG:</label><input type="text" class="input-text" id="input-3" list="lista-orgaos" oninput="updatePreview()">`;
            updatePreview();
            return;
        }
        if(config.inputs && config.inputs.length > 0) {
            document.getElementById('input-area').classList.remove('hidden');
            if (mod === 'abertura_bd') {
                container.innerHTML += `<label>Chamado nº:</label>
                <input type="text" class="input-text" id="input-0" oninput="updatePreview()">`;
                container.innerHTML += `<label>Tipo de Relatório:</label>
                <select class="input-text" id="input-1" onchange="updatePreview(); toggleBDField()">
                    <option value="contendo os usuários que possuem acesso ao órgão">Acesso ao órgão</option>
                    <option value="contendo os usuários que possuem acesso à unidade">Acesso à unidade</option>
                    <option value="contendo os usuários que iniciaram processos na unidade">Iniciaram processos na unidade</option>
                    <option value="contendo histórico de acessos do usuário">Histórico de acessos do usuário</option>
                </select>`;
                container.innerHTML += `<label id="label-dinamico">Órgão:</label>
                <input type="text" class="input-text" id="input-2" list="lista-orgaos" oninput="updatePreview()">`;
            } else {
                config.inputs.forEach((labelTxt, index) => {
                    const label = document.createElement('label');
                    label.innerText = labelTxt + ":";
                    container.appendChild(label);
                    if((sys === 'sei' && ['criacao', 'lotacao', 'reabertura', 'desanexar'].includes(mod)) || (sys === 'grp' && ['criacao_acesso', 'reset_senha'].includes(mod)) || (config.multiline && config.multiline[index])) {
                        const area = document.createElement('textarea');
                        area.id = `input-${index}`;
                        area.placeholder = config.placeholder || "Digite os dados...";
                        area.oninput = updatePreview;
                        container.appendChild(area);
                    } else {
                        const input = document.createElement('input');
                        input.className = 'input-text';
                        input.id = `input-${index}`;
                        input.placeholder = config.placeholder || "";
                        input.oninput = updatePreview;
                        container.appendChild(input);
                    }
                });
            }
        } else if(!config.checkboxes || config.checkboxes.length === 0) { 
            document.getElementById('input-area').classList.add('hidden'); 
        } else {
            document.getElementById('input-area').classList.remove('hidden');
        }
        
        // Adicionar checkboxes se existirem
        if(config.checkboxes && config.checkboxes.length > 0) {
            const checkboxLabel = document.createElement('label');
            checkboxLabel.innerText = "Tipos de Cadastro:";
            checkboxLabel.style.marginTop = "15px";
            checkboxLabel.style.fontWeight = "bold";
            container.appendChild(checkboxLabel);
            
            const checkboxContainer = document.createElement('div');
            checkboxContainer.className = 'checkboxes-group';
            
            config.checkboxes.forEach((tipo, idx) => {
                const checkboxDiv = document.createElement('div');
                checkboxDiv.className = 'checkbox-item';
                
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.id = `checkbox-${idx}`;
                checkbox.className = 'tipo-checkbox';
                checkbox.onchange = updatePreview;
                
                const checkboxLabel = document.createElement('label');
                checkboxLabel.htmlFor = `checkbox-${idx}`;
                checkboxLabel.innerText = tipo;
                
                checkboxDiv.appendChild(checkbox);
                checkboxDiv.appendChild(checkboxLabel);
                checkboxContainer.appendChild(checkboxDiv);
            });
            
            container.appendChild(checkboxContainer);
        }
        
        updatePreview();
    }

    function toggleBDField() {
        const tipo = document.getElementById('input-1').value;
        const label = document.getElementById('label-dinamico');
        const input = document.getElementById('input-2');
        if (tipo.includes('órgão')) { label.innerText = "Órgão:"; input.setAttribute('list', 'lista-orgaos');
        } else if (tipo.includes('unidade')) { label.innerText = "Unidade:"; input.removeAttribute('list');
        } else { label.innerText = "Usuário:"; input.removeAttribute('list'); }
    }

    function updatePreview() {
        if(!currentModel) return;
        const config = database[currentSystem][currentModel];
        const values = config.inputs.map((_, i) => document.getElementById(`input-${i}`).value || "____");
        
        // Coletar checkboxes marcados
        let checkedTypes = [];
        if(config.checkboxes) {
            config.checkboxes.forEach((_, idx) => {
                const checkbox = document.getElementById(`checkbox-${idx}`);
                if(checkbox && checkbox.checked) {
                    checkedTypes.push(config.checkboxes[idx]);
                }
            });
        }
        
        const text = renderModel(currentSystem, currentModel, values, checkedTypes);
        lastGenerated = config.noGreeting ? text : applyGreeting(text);
        document.getElementById('preview').value = lastGenerated;
    }

    // Último texto montado automaticamente (modelo + campos). Se o copiado for diferente, foi editado à mão.
    let lastGenerated = '';

    // Respostas com campos de entrada só são registradas quando ao menos um campo de texto foi preenchido
    function inputsFilled() {
        if (!currentModel || !database[currentSystem] || !database[currentSystem][currentModel]) return false;
        const inputs = database[currentSystem][currentModel].inputs || [];
        if (inputs.length === 0) return true; // resposta sem campos: registra sempre
        return inputs.some((_, i) => {
            const el = document.getElementById(`input-${i}`);
            // campos de lista (select) sempre têm valor, então não contam como "preenchidos"
            return el && el.tagName !== 'SELECT' && el.value.trim() !== '';
        });
    }

    // Texto padrão do modelo: campos vazios, nenhuma caixa marcada, com a saudação atual
    function defaultText(sys, mod) {
        const config = database[sys] && database[sys][mod];
        if (!config) return '';
        let t = '';
        try { t = renderModel(sys, mod, (config.inputs || []).map(() => '____'), []); } catch (e) { return ''; }
        return config.noGreeting ? t : applyGreeting(t);
    }

    // true se o texto copiado é diferente do texto padrão (algo foi digitado/editado)
    function isEdited(sys, mod, text) {
        return String(text).trim() !== defaultText(sys, mod).trim();
    }

    function copyText() {
        const text = document.getElementById('preview').value;
        if(!text) return;
        navigator.clipboard.writeText(text).then(() => {
            const status = document.getElementById('status');
            // Registra se: a resposta não tem campos, algum campo foi preenchido, ou o texto foi editado
            if (inputsFilled() || isEdited(currentSystem, currentModel, text)) {
                const editado = String(text).trim() !== String(lastGenerated).trim();
                registerUse(currentSystem, currentModel, text, editado);
                status.innerText = "Copiado com sucesso!";
            } else {
                status.innerText = "Copiado! (não registrado: preencha os campos)";
            }
            setTimeout(() => { status.innerText = ""; }, 2500);
        });
    }

    function clearAll() {
        if(!currentModel) return;
        const config = database[currentSystem][currentModel];
        config.inputs.forEach((_, i) => {
            const el = document.getElementById(`input-${i}`);
            if(el) el.value = '';
        });
        // Desmarcar checkboxes
        if(config.checkboxes) {
            config.checkboxes.forEach((_, i) => {
                const checkbox = document.getElementById(`checkbox-${i}`);
                if(checkbox) checkbox.checked = false;
            });
        }
        updatePreview();
    }

    /* ===================== SAUDAÇÃO AUTOMÁTICA ===================== */
    function isGreetingOn() {
        try { return localStorage.getItem('saudacao_auto') === 'on'; } catch (e) { return false; }
    }

    function getGreeting() {
        const h = new Date().getHours();
        if (h >= 5 && h < 12) return 'bom dia';
        if (h >= 12 && h < 18) return 'boa tarde';
        return 'boa noite';
    }

    // "Prezado(a)," -> "Prezado(a), bom dia!"; textos sem "Prezado" recebem "Bom dia!" no início
    function applyGreeting(text) {
        if (!isGreetingOn() || !text) return text;
        const greeting = getGreeting();
        const re = /^(Prezad[oa]s?(?:\(a\)|\(as\))?),/;
        if (re.test(text)) return text.replace(re, `$1, ${greeting}!`);
        return greeting.charAt(0).toUpperCase() + greeting.slice(1) + '!\n\n' + text;
    }

    function updateGreetingButton() {
        const btn = document.getElementById('greeting-toggle');
        if (!btn) return;
        const on = isGreetingOn();
        btn.classList.toggle('on', on);
        btn.setAttribute('aria-pressed', on);
        btn.title = on
            ? `Saudação automática LIGADA (agora: "${getGreeting()}")`
            : 'Saudação automática DESLIGADA';
    }

    function toggleGreeting() {
        try { localStorage.setItem('saudacao_auto', isGreetingOn() ? 'off' : 'on'); } catch (e) {}
        updateGreetingButton();
        updatePreview();
    }

    document.addEventListener('DOMContentLoaded', updateGreetingButton);

    /* ===================== BUSCA DE RESPOSTAS ===================== */
    const SYSTEM_NAMES = {
        sei: 'SEI', eturmalina: 'e-Turmalina', integracao: 'Integração',
        grp: 'GRP', vpn: 'VPN', compras: 'Compras'
    };
    let searchIndex = null;
    let searchMatches = [];
    let searchActive = -1;

    function normalizeText(s) {
        return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    }

    // Monta o índice a partir dos botões existentes: novas respostas entram na busca automaticamente
    function buildSearchIndex() {
        const seen = new Set();
        searchIndex = [];
        document.querySelectorAll('.model-btn[onclick*="selectModel("]').forEach(btn => {
            const m = btn.getAttribute('onclick').match(/selectModel\('([^']+)',\s*'([^']+)'/);
            if (!m) return;
            const sys = m[1], mod = m[2];
            const key = sys + '|' + mod;
            if (seen.has(key) || !database[sys] || !database[sys][mod]) return;
            seen.add(key);
            const config = database[sys][mod];
            let body = '';
            try { body = renderModel(sys, mod, config.inputs.map(() => ''), []); } catch (e) {}
            const label = btn.textContent.trim();
            searchIndex.push({
                sys, mod, label,
                labelNorm: normalizeText(label),
                textNorm: normalizeText(label + ' ' + (SYSTEM_NAMES[sys] || sys) + ' ' + body)
            });
        });

        // Links da aba Utilidades: ao escolher, abrem em outra aba
        document.querySelectorAll('#utilidades-models .model-btn').forEach(el => {
            const a = el.querySelector('a[href]');
            if (!a) return;
            const label = (el.firstChild && el.firstChild.textContent || '').trim();
            if (!label) return;
            const url = a.href;
            searchIndex.push({
                url, label,
                labelNorm: normalizeText(label),
                textNorm: normalizeText(label + ' link ' + url)
            });
        });
    }

    function searchResponses() {
        if (!searchIndex) buildSearchIndex();
        const input = document.getElementById('search-input');
        const list = document.getElementById('search-results');
        const terms = normalizeText(input.value).split(/\s+/).filter(Boolean);
        list.innerHTML = '';
        searchActive = -1;

        if (terms.length === 0) { list.classList.add('hidden'); searchMatches = []; return; }

        // Resultados com o termo no nome aparecem primeiro
        const score = item => terms.filter(t => item.labelNorm.includes(t)).length;
        searchMatches = searchIndex
            .filter(item => terms.every(t => item.textNorm.includes(t)))
            .sort((a, b) => score(b) - score(a));

        if (searchMatches.length === 0) {
            const li = document.createElement('li');
            li.className = 'search-empty';
            li.textContent = 'Nenhuma resposta encontrada.';
            list.appendChild(li);
        } else {
            searchMatches.forEach((item, i) => {
                const li = document.createElement('li');
                li.className = 'search-item';
                const name = document.createElement('span');
                name.textContent = item.label;
                const tag = document.createElement('span');
                tag.className = 'search-tag';
                if (item.url) {
                    tag.textContent = 'Link ↗';
                    tag.classList.add('search-tag-link');
                    li.title = item.url;
                } else {
                    tag.textContent = SYSTEM_NAMES[item.sys] || item.sys;
                }
                li.append(name, tag);
                li.onmousedown = (e) => { e.preventDefault(); openSearchResult(i); };
                list.appendChild(li);
            });
        }
        list.classList.remove('hidden');
    }

    function searchKeydown(e) {
        const items = document.querySelectorAll('#search-results .search-item');
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            if (!items.length) return;
            e.preventDefault();
            searchActive = (searchActive + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
            items.forEach((li, i) => li.classList.toggle('active', i === searchActive));
            items[searchActive].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (searchMatches.length) openSearchResult(searchActive >= 0 ? searchActive : 0);
        } else if (e.key === 'Escape') {
            closeSearch(true);
        }
    }

    function closeSearch(clear) {
        document.getElementById('search-results').classList.add('hidden');
        if (clear) document.getElementById('search-input').value = '';
        searchActive = -1;
    }

    function openSearchResult(i) {
        const item = searchMatches[i];
        if (!item) return;
        closeSearch(true);
        document.getElementById('search-input').blur();
        if (item.url) {
            window.open(item.url, '_blank', 'noopener');
            return;
        }
        closeMenu();
        showSystem(item.sys);
        // showSystem auto-seleciona o primeiro modelo com setTimeout; selecionamos o escolhido depois dele
        setTimeout(() => {
            const btn = document.querySelector(`#${item.sys}-models .model-btn[onclick*="'${item.mod}'"]`);
            if (btn && btn.classList.contains('submenu-item') && btn.classList.contains('hidden')) {
                document.querySelectorAll('.submenu-item').forEach(el => el.classList.remove('hidden'));
            }
            selectModel(item.sys, item.mod, btn);
            if (btn) btn.scrollIntoView({ block: 'nearest' });
        }, 10);
    }

    document.addEventListener('click', (e) => {
        if (!e.target.closest('#search-box')) closeSearch(false);
    });

    // Atalho: Ctrl+K (ou "/" fora de campos de texto) foca a busca
    document.addEventListener('keydown', (e) => {
        const tag = document.activeElement ? document.activeElement.tagName : '';
        const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(tag);
        if ((e.ctrlKey && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) {
            const input = document.getElementById('search-input');
            if (!input) return;
            e.preventDefault();
            input.focus();
            input.select();
        }
    });

    /* ===================== LOGIN (usuário e senha de cada pessoa) =====================
       A senha nunca fica no site: o servidor confere e devolve um "crachá" (token)
       que vale até o fim do dia. Todas as permissões são conferidas no servidor. */
    const API_URL = 'https://respostas-api.isaias-chaves86.workers.dev/'; // endereço da API (Cloudflare Workers)
    const SESSION_KEY = 'sessao_v2';
    let session = loadSession(); // { token, expira, usuario: { login, nome, perfis, master, trocar_senha } }

    function loadSession() {
        try {
            const s = JSON.parse(localStorage.getItem('sessao_v2') || 'null');
            if (s && s.token && s.usuario && s.expira > Date.now()) return s;
        } catch (e) {}
        return null;
    }
    function saveSession(s) {
        session = s;
        try { if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s)); else localStorage.removeItem(SESSION_KEY); } catch (e) {}
    }

    function getAttendant() { return session && session.usuario ? session.usuario.nome : ''; }
    function getLogin() { return session && session.usuario ? session.usuario.login : ''; }
    function getPerfis() {
        if (!session) return [];
        const u = session.usuario;
        return u.master ? Array.from(new Set(['Administrador'].concat(u.perfis || []))) : (u.perfis || []);
    }

    function updateAttendantButton() {
        const el = document.getElementById('attendant-name');
        if (el) el.textContent = getAttendant() || 'Entrar';
    }

    class ApiError extends Error {
        constructor(msg, status, data) { super(msg); this.status = status; this.data = data || {}; }
    }

    async function api(body) {
        const headers = { 'Content-Type': 'application/json' };
        if (session && session.token) headers.Authorization = 'Bearer ' + session.token;
        let r;
        try { r = await fetch(API_URL, { method: 'POST', headers, body: JSON.stringify(body) }); }
        catch (e) { throw new ApiError('sem conexão com o servidor', 0); }
        let data = {};
        try { data = await r.json(); } catch (e) {}
        if (r.status === 401 && body.acao !== 'login') sessionExpired();
        if (r.status === 403 && data.trocar_senha) showChangePassword(true);
        if (!r.ok || !data.ok) throw new ApiError(data.erro || ('erro ' + r.status), r.status, data);
        return data;
    }
    const apiGet = params => api(params);
    function apiPost(body) {
        if (Array.isArray(body)) return api({ acao: 'registrar', itens: body });
        if (body && body.acao === 'nota') return api({ acao: 'nota_salvar', texto: body.texto, ts: body.ts });
        return api(body);
    }

    const capitalizar = t => { t = String(t || ''); return t.charAt(0).toUpperCase() + t.slice(1); };

    function showLogin(msg) {
        const ov = document.getElementById('login-overlay');
        ov.style.display = '';
        document.getElementById('error-msg').textContent = msg || '';
        const user = document.getElementById('login-user');
        try { if (!user.value) user.value = localStorage.getItem('ultimo_login') || ''; } catch (e) {}
        setTimeout(() => (user.value ? document.getElementById('pass-input') : user).focus(), 50);
    }

    // Chamado ao abrir o site
    function checkLoginState() {
        try { localStorage.removeItem('acessoPermitido'); localStorage.removeItem('atendente_nome'); } catch (e) {} // versão antiga
        updateAttendantButton();
        if (!session) { showLogin(); return; }
        document.getElementById('login-overlay').style.display = 'none';
        updateAdminUI();
        if (session.usuario.trocar_senha) { showChangePassword(true); return; }
        loadNotes();
        // confere se a sessão continua valendo (e atualiza perfis)
        api({ acao: 'me' }).then(d => {
            session.usuario = d.usuario;
            saveSession(session);
            updateAttendantButton();
            updateAdminUI();
        }).catch(() => {});
    }

    async function doLogin() {
        const userEl = document.getElementById('login-user'), passEl = document.getElementById('pass-input');
        const btn = document.getElementById('login-btn'), err = document.getElementById('error-msg');
        const login = userEl.value.trim().toLowerCase().replace(/@.*$/, '');
        const senha = passEl.value;
        if (!login || !senha) { err.textContent = 'Informe login e senha.'; return; }
        err.textContent = '';
        btn.disabled = true;
        btn.textContent = 'Entrando...';
        try {
            const data = await api({ acao: 'login', login, senha });
            passEl.value = '';
            try { localStorage.setItem('ultimo_login', login); } catch (e) {}
            saveSession({ token: data.token, expira: data.expira, usuario: data.usuario });
            document.getElementById('login-overlay').style.display = 'none';
            updateAttendantButton();
            updateAdminUI();
            if (data.usuario.trocar_senha) showChangePassword(true);
            else startSession();
        } catch (e) {
            err.textContent = e.status === 0 ? 'Sem conexão com o servidor. Verifique a internet e tente de novo.' : capitalizar(e.message);
            passEl.select();
        } finally {
            btn.disabled = false;
            btn.textContent = 'Entrar';
        }
    }

    function startSession() {
        refreshConfig().catch(() => {});
        flushMetrics();
        loadNotes();
        if (currentSystem === 'historico') loadHistory(true);
        if (currentSystem === 'admin') showSystem('admin');
        const st = document.getElementById('status');
        if (st) { st.innerText = `Bem-vindo(a), ${getAttendant()}!`; setTimeout(() => { st.innerText = ''; }, 2500); }
    }

    // Sessão vencida (fim do dia) ou encerrada: pede login de novo; nada da fila se perde
    function sessionExpired() {
        if (!session) return;
        saveSession(null);
        remoteConfig.usuarios = null;
        updateAttendantButton();
        updateAdminUI();
        showLogin('Sua sessão terminou. Entre de novo para continuar.');
    }

    async function logout() {
        closeAccount();
        const nome = getAttendant();
        try { await flushNotesNow(); } catch (e) {}
        try { await flushMetrics(); } catch (e) {}
        try { await api({ acao: 'logout' }); } catch (e) {}
        try {
            localStorage.removeItem(notesKey(nome));  // não deixa as notas no computador
            localStorage.removeItem(CONFIG_CACHE_KEY);
        } catch (e) {}
        saveSession(null);
        location.reload();
    }

    function openAccount() {
        if (!session) { showLogin(); return; }
        const u = session.usuario;
        document.getElementById('conta-nome').textContent = u.nome;
        document.getElementById('conta-info').textContent = `${u.login} · ${getPerfis().join(', ') || 'sem perfil'}${u.master ? ' · master' : ''}`;
        document.getElementById('conta-overlay').classList.remove('hidden');
    }
    function closeAccount() { document.getElementById('conta-overlay').classList.add('hidden'); }

    let changeMandatory = false;
    function showChangePassword(obrigatorio) {
        changeMandatory = !!obrigatorio;
        document.getElementById('senha-hint').textContent = obrigatorio
            ? 'Você entrou com uma senha provisória. Crie sua senha pessoal para continuar.'
            : 'Escolha uma nova senha.';
        document.getElementById('senha-cancel').classList.toggle('hidden', changeMandatory);
        ['senha-atual', 'senha-nova', 'senha-nova2'].forEach(id => { document.getElementById(id).value = ''; });
        document.getElementById('senha-error').textContent = '';
        document.getElementById('senha-overlay').classList.remove('hidden');
        setTimeout(() => document.getElementById('senha-atual').focus(), 50);
    }
    function closeChangePassword() {
        if (changeMandatory) return;
        document.getElementById('senha-overlay').classList.add('hidden');
    }

    async function doChangePassword() {
        const atual = document.getElementById('senha-atual').value;
        const nova = document.getElementById('senha-nova').value;
        const nova2 = document.getElementById('senha-nova2').value;
        const err = document.getElementById('senha-error');
        if (!atual) { err.textContent = 'Informe a senha atual.'; return; }
        if (nova.length < 4) { err.textContent = 'A nova senha precisa ter pelo menos 4 caracteres.'; return; }
        if (nova.length > 72) { err.textContent = 'A nova senha pode ter no máximo 72 caracteres.'; return; }
        if (nova !== nova2) { err.textContent = 'A confirmação não é igual à nova senha.'; return; }
        err.textContent = 'Salvando...';
        try {
            const d = await api({ acao: 'trocar_senha', atual, nova });
            session.usuario = d.usuario;
            saveSession(session);
            document.getElementById('senha-overlay').classList.add('hidden');
            const eraObrigatorio = changeMandatory;
            changeMandatory = false;
            if (eraObrigatorio) startSession();
            const st = document.getElementById('status');
            if (st) { st.innerText = 'Senha alterada ✓'; setTimeout(() => { st.innerText = ''; }, 2500); }
        } catch (e) {
            err.textContent = e.status === 0 ? 'Sem conexão com o servidor.' : capitalizar(e.message) + '.';
        }
    }

    /* ===================== REGISTRO DE USO (métricas) ===================== */
    // Cada cópia vira uma linha na planilha. Respostas sem campos não enviam texto (só contam o uso).
    // Respostas com campos enviam o texto com as senhas escondidas.
    const METRICS_QUEUE_KEY = 'metricas_pendentes';
    let metricsSending = false;
    let lastCopy = null; // evita registrar a mesma resposta, sem alteração, em menos de 15s

    function getModelLabel(sys, mod) {
        const btn = document.querySelector(`#${sys}-models .model-btn[onclick*="'${mod}'"]`);
        return btn ? btn.textContent.trim() : mod;
    }

    // Esconde senhas: valores digitados em campos "Senha" e o restante de linhas "...senha...: valor"
    function maskPasswords(text, sys, mod) {
        let out = text;
        const config = database[sys] && database[sys][mod];
        if (config && config.inputs) {
            config.inputs.forEach((label, i) => {
                if (!/senha/i.test(label)) return;
                const el = document.getElementById(`input-${i}`);
                const v = el && el.value.trim();
                if (v && v.length >= 3) out = out.split(v).join('••••');
            });
        }
        return out.replace(/(senha[^:\n]*:[ \t]*)([^\n]+)/gi, '$1••••');
    }

    // editado = true quando a pessoa alterou o texto à mão (diferente do que o modelo + campos geraram)
    function registerUse(sys, mod, text, editado) {
        const now = Date.now();
        if (lastCopy && lastCopy.sys === sys && lastCopy.mod === mod && lastCopy.text === text && now - lastCopy.ts < 15000) return;
        lastCopy = { sys, mod, text, ts: now };
        // Só grava o texto quando ele difere do padrão (campos preenchidos ou edição manual).
        // Texto padrão sem alteração não é gravado: apenas conta o uso.
        const saveText = isEdited(sys, mod, text);
        const q = loadMetricsQueue();
        q.push({
            id: now.toString(36) + Math.random().toString(36).slice(2, 7),
            ts: new Date(now).toISOString(),
            sistema: SYSTEM_NAMES[sys] || sys,
            resposta: getModelLabel(sys, mod),
            chave: sys + '|' + mod,
            atendente: getAttendant() || 'Não identificado',
            login: getLogin(),
            texto: saveText ? maskPasswords(text, sys, mod) : '',
            editado: editado === true
        });
        saveMetricsQueue(q);
        flushMetrics();
    }

    function loadMetricsQueue() {
        try { const a = JSON.parse(localStorage.getItem(METRICS_QUEUE_KEY) || '[]'); return Array.isArray(a) ? a : []; }
        catch (e) { return []; }
    }
    function saveMetricsQueue(a) {
        try { localStorage.setItem(METRICS_QUEUE_KEY, JSON.stringify(a.slice(-2000))); } catch (e) {}
    }

    // Envia a fila; se estiver sem internet, tenta de novo depois (nada se perde)
    async function flushMetrics() {
        if (!session || metricsSending) return;
        const login = getLogin();
        // só envia o que foi copiado por quem está logado (computador compartilhado)
        const q = loadMetricsQueue().filter(i => !i.login || i.login === login).slice(0, 100);
        if (!q.length) return;
        metricsSending = true;
        try {
            await apiPost(q);
            const enviados = new Set(q.map(i => i.id));
            saveMetricsQueue(loadMetricsQueue().filter(i => !enviados.has(i.id))); // remove só o que foi enviado
        } catch (e) {
            // falha de rede ou sessão encerrada: mantém na fila
        } finally {
            metricsSending = false;
        }
    }

    window.addEventListener('online', flushMetrics);

    /* ===================== HISTÓRICO (Eu / Equipe, últimos 90 dias) ===================== */
    const HIST_DAYS = 90;
    let histScope = 'eu';        // 'eu' | 'equipe'
    let histFilter = 'todos';    // sistema selecionado
    let histResumo = null;
    let histSearchTimer = null;
    let histRequest = 0;         // descarta respostas antigas quando outra requisição já foi feita

    function histParams(extra) {
        const p = Object.assign({ dias: HIST_DAYS }, extra);
        if (histScope === 'eu') p.escopo = 'eu';
        return p;
    }

    function setHistScope(scope) {
        histScope = scope;
        document.querySelectorAll('.hist-scope-btn').forEach(b => b.classList.toggle('active', b.dataset.scope === scope));
        loadHistory(true);
    }

    function setHistMessage(msg) {
        const listEl = document.getElementById('hist-list');
        listEl.innerHTML = '';
        const p = document.createElement('p');
        p.className = 'hist-empty';
        p.textContent = msg;
        listEl.appendChild(p);
    }

    function formatDateTime(ts) {
        const d = new Date(ts);
        const p = n => String(n).padStart(2, '0');
        return `${p(d.getDate())}/${p(d.getMonth() + 1)} às ${p(d.getHours())}:${p(d.getMinutes())}`;
    }

    function updateHistoryStats(stats) {
        const s = stats || {};
        document.getElementById('hist-today').textContent = s.hoje != null ? s.hoje : '–';
        document.getElementById('hist-7d').textContent = s.d7 != null ? s.d7 : '–';
        document.getElementById('hist-30d').textContent = s.d30 != null ? s.d30 : '–';
        document.getElementById('hist-90d').textContent = s.d90 != null ? s.d90 : '–';
    }

    // reset = true ao entrar na aba / trocar Eu-Equipe: limpa a busca e o filtro
    async function loadHistory(reset) {
        if (reset) {
            histFilter = 'todos';
            const s = document.getElementById('hist-search');
            if (s) s.value = '';
        }
        const searchVal = (document.getElementById('hist-search').value || '').trim();
        if (searchVal.length >= 2) return runHistorySearch();

        const req = ++histRequest;
        setHistMessage('Carregando...');
        updateHistoryStats(null);
        await flushMetrics(); // envia o que estiver pendente antes de consultar
        try {
            const data = await apiGet(histParams({ acao: 'resumo' }));
            if (req !== histRequest) return;
            histResumo = data;
            updateHistoryStats(data.stats);
            renderHistoryGroups();
        } catch (e) {
            if (req !== histRequest) return;
            setHistMessage('Não foi possível carregar o histórico. Verifique a conexão e clique em "Atualizar".');
        }
    }

    function renderHistoryFilters(grupos) {
        const filtersEl = document.getElementById('hist-filters');
        filtersEl.innerHTML = '';
        if (!grupos.length) return;
        const totals = {};
        grupos.forEach(g => { totals[g.sistema] = (totals[g.sistema] || 0) + g.total; });
        const all = grupos.reduce((a, g) => a + g.total, 0);
        const mkChip = (key, text, count) => {
            const b = document.createElement('button');
            b.className = 'hist-chip' + (histFilter === key ? ' active' : '');
            b.textContent = `${text} (${count})`;
            b.onclick = () => { histFilter = key; renderHistoryGroups(); };
            filtersEl.appendChild(b);
        };
        mkChip('todos', 'Todos', all);
        orderedSystems(Object.keys(totals)).forEach(s => mkChip(s, s, totals[s]));
    }

    // Ordena os sistemas na mesma ordem do menu
    function orderedSystems(list) {
        const order = Object.values(SYSTEM_NAMES);
        return list.slice().sort((a, b) => {
            const ia = order.indexOf(a), ib = order.indexOf(b);
            return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
        });
    }

    function renderHistoryGroups() {
        const grupos = (histResumo && histResumo.grupos) || [];
        if (histFilter !== 'todos' && !grupos.some(g => g.sistema === histFilter)) histFilter = 'todos';
        renderHistoryFilters(grupos);
        const listEl = document.getElementById('hist-list');
        listEl.innerHTML = '';
        if (!grupos.length) {
            setHistMessage(histScope === 'eu'
                ? 'Você não tem respostas registradas nos últimos 90 dias.'
                : 'Nenhuma resposta registrada pela equipe nos últimos 90 dias.');
            return;
        }
        const bySys = {};
        grupos.forEach(g => (bySys[g.sistema] = bySys[g.sistema] || []).push(g));

        orderedSystems(Object.keys(bySys)).filter(s => histFilter === 'todos' || s === histFilter).forEach(sys => {
            const section = document.createElement('section');
            section.className = 'hist-system';
            const h2 = document.createElement('h2');
            h2.className = 'hist-system-title';
            h2.textContent = sys + ' ';
            const cnt = document.createElement('span');
            cnt.className = 'hist-count';
            cnt.textContent = bySys[sys].reduce((a, g) => a + g.total, 0);
            h2.appendChild(cnt);
            section.appendChild(h2);

            bySys[sys].forEach(g => {
                const det = document.createElement('details');
                det.className = 'hist-model';
                const sum = document.createElement('summary');
                sum.textContent = g.resposta;
                const c = document.createElement('span');
                c.className = 'hist-count';
                c.textContent = g.total;
                c.title = 'Vezes usada';
                sum.appendChild(c);
                if (g.editadas > 0) {
                    const ed = document.createElement('span');
                    ed.className = 'hist-edited';
                    ed.textContent = `✎ ${g.editadas}`;
                    ed.title = g.editadas === 1 ? 'Editada à mão 1 vez antes de copiar' : `Editada à mão ${g.editadas} vezes antes de copiar`;
                    sum.appendChild(ed);
                }
                det.appendChild(sum);
                // As respostas do grupo são carregadas só quando ele é aberto
                det.addEventListener('toggle', () => { if (det.open && !det.dataset.loaded) loadGroupItems(det, g.chave); });
                section.appendChild(det);
            });
            listEl.appendChild(section);
        });
    }

    async function loadGroupItems(det, chave) {
        det.dataset.loaded = '1';
        const box = document.createElement('div');
        box.className = 'hist-loading';
        box.textContent = 'Carregando...';
        det.appendChild(box);
        try {
            const data = await apiGet(histParams({ acao: 'itens', chave }));
            box.remove();
            data.itens.forEach(it => det.appendChild(renderHistoryItem(it, false)));
            if (data.total > data.itens.length) det.appendChild(moreNote(data.total - data.itens.length));
        } catch (e) {
            box.textContent = 'Não foi possível carregar. Feche e abra o grupo para tentar de novo.';
            delete det.dataset.loaded;
        }
    }

    function moreNote(n) {
        const p = document.createElement('p');
        p.className = 'hist-more';
        p.textContent = `+ ${n} resposta(s) mais antiga(s). Use a busca para encontrar uma específica.`;
        return p;
    }

    // Texto exibido: o salvo na planilha ou, nas respostas sem campos, o modelo padrão
    function itemText(it) {
        if (it.texto) return it.texto;
        const [sys, mod] = String(it.chave).split('|');
        const config = database[sys] && database[sys][mod];
        if (!config) return it.resposta;
        try { return renderModel(sys, mod, config.inputs.map(() => '____'), []); } catch (e) { return it.resposta; }
    }

    function renderHistoryItem(it, showTag) {
        const entry = document.createElement('div');
        entry.className = 'hist-entry';

        const meta = document.createElement('div');
        meta.className = 'hist-meta';
        const left = document.createElement('span');
        left.textContent = 'Último uso: ' + formatDateTime(it.ultimo);
        const uses = document.createElement('span');
        uses.className = 'hist-uses';
        uses.textContent = it.vezes === 1 ? 'Usada 1 vez' : `Usada ${it.vezes} vezes`;
        if (it.editadas > 0) uses.textContent += it.editadas === it.vezes ? ' · ✎ editada à mão' : ` · ✎ editada à mão ${it.editadas}x`;
        meta.append(left, uses);
        entry.appendChild(meta);

        if (showTag) {
            const tag = document.createElement('div');
            tag.className = 'hist-tag';
            tag.textContent = `${it.sistema} › ${it.resposta}`;
            entry.appendChild(tag);
        }

        const text = document.createElement('div');
        text.className = 'hist-text';
        const full = itemText(it);
        text.textContent = full;
        text.title = 'Clique para expandir/recolher';
        text.onclick = () => text.classList.toggle('expanded');
        entry.appendChild(text);

        const footer = document.createElement('div');
        footer.className = 'hist-footer';
        const who = document.createElement('span');
        who.className = 'hist-who';
        if (histScope === 'equipe') {
            who.textContent = 'Por: ' + Object.entries(it.atendentes || {})
                .sort((a, b) => b[1] - a[1])
                .map(([n, c]) => c > 1 ? `${n} (${c})` : n).join(', ');
        }
        const copy = document.createElement('button');
        copy.className = 'hist-btn hist-btn-copy';
        copy.textContent = 'Copiar';
        copy.onclick = () => navigator.clipboard.writeText(full).then(() => {
            copy.textContent = 'Copiado!';
            setTimeout(() => { copy.textContent = 'Copiar'; }, 1500);
        });
        footer.append(who, copy);
        entry.appendChild(footer);
        return entry;
    }

    // Busca nas respostas (texto, sistema, tipo e pessoa)
    function onHistorySearch() {
        clearTimeout(histSearchTimer);
        histSearchTimer = setTimeout(() => {
            const v = document.getElementById('hist-search').value.trim();
            if (v.length >= 2) runHistorySearch();
            else if (v.length === 0) loadHistory(false);
        }, 450);
    }

    async function runHistorySearch() {
        const q = document.getElementById('hist-search').value.trim();
        const req = ++histRequest;
        document.getElementById('hist-filters').innerHTML = '';
        setHistMessage('Buscando...');
        try {
            const data = await apiGet(histParams({ acao: 'buscar', q }));
            if (req !== histRequest) return;
            const listEl = document.getElementById('hist-list');
            listEl.innerHTML = '';
            if (!data.itens.length) { setHistMessage(`Nenhuma resposta encontrada para "${q}".`); return; }
            const info = document.createElement('p');
            info.className = 'hist-search-info';
            info.textContent = `${data.total} resultado(s) para "${q}"` + (data.total > data.itens.length ? ` — mostrando os ${data.itens.length} mais recentes` : '');
            listEl.appendChild(info);
            data.itens.forEach(it => listEl.appendChild(renderHistoryItem(it, true)));
        } catch (e) {
            if (req !== histRequest) return;
            setHistMessage('Não foi possível buscar. Verifique a conexão e tente de novo.');
        }
    }

    /* ===================== BLOCO DE NOTAS (por pessoa, salvo na planilha) ===================== */
    const NOTES_DEBOUNCE = 1500;
    let notesTimer = null;
    let notesOwner = '';      // de quem é o texto que está na tela
    let notesDirty = false;

    function notesKey(nome) { return 'notas_' + nome; }

    function readLocalNotes(nome) {
        try { const o = JSON.parse(localStorage.getItem(notesKey(nome)) || 'null'); return o && typeof o.texto === 'string' ? o : null; }
        catch (e) { return null; }
    }
    function writeLocalNotes(nome, texto, ts) {
        try { localStorage.setItem(notesKey(nome), JSON.stringify({ texto, ts })); } catch (e) {}
    }

    function setNotesStatus(msg) {
        const el = document.getElementById('notes-status');
        if (el) el.textContent = msg;
    }

    async function loadNotes() {
        const nome = getAttendant();
        const area = document.getElementById('notes-area');
        if (!nome || !area) return;
        notesOwner = nome;
        notesDirty = false;
        let local = readLocalNotes(nome);

        // Migra o bloco antigo (antes de existir usuário) para a primeira pessoa que entrar neste computador
        try {
            const antigo = localStorage.getItem('rascunho_notas');
            if (antigo && (!local || !local.texto)) {
                local = { texto: antigo, ts: Date.now() };
                writeLocalNotes(nome, antigo, local.ts);
                apiPost({ acao: 'nota', nome, texto: antigo, ts: local.ts });
            }
            if (antigo) localStorage.removeItem('rascunho_notas');
        } catch (e) {}

        area.value = local ? local.texto : '';
        setNotesStatus('Sincronizando...');
        try {
            const data = await apiGet({ acao: 'nota', nome });
            if (notesOwner !== nome) return;
            const localTs = local ? local.ts : 0;
            if (data.ts > localTs && !notesDirty) {
                area.value = data.texto;
                writeLocalNotes(nome, data.texto, data.ts);
            } else if (localTs > data.ts) {
                await apiPost({ acao: 'nota', nome, texto: local.texto, ts: localTs }); // envia o que só estava aqui
            }
            setNotesStatus('Salvo na nuvem ✓');
        } catch (e) {
            setNotesStatus('Sem conexão — salvo apenas neste computador por enquanto.');
        }
    }

    function saveNotes() {
        const nome = getAttendant();
        if (!nome || nome !== notesOwner) return;
        const texto = document.getElementById('notes-area').value;
        notesDirty = true;
        writeLocalNotes(nome, texto, Date.now());
        setNotesStatus('Salvando...');
        clearTimeout(notesTimer);
        notesTimer = setTimeout(flushNotesNow, NOTES_DEBOUNCE);
    }

    async function flushNotesNow() {
        clearTimeout(notesTimer);
        if (!notesDirty || !notesOwner) return;
        const local = readLocalNotes(notesOwner);
        if (!local) return;
        notesDirty = false;
        try {
            await apiPost({ acao: 'nota', nome: notesOwner, texto: local.texto, ts: local.ts });
            setNotesStatus(local.texto.length > 49000
                ? '⚠ Nota muito grande: só os primeiros 49.000 caracteres são salvos na nuvem.'
                : 'Salvo na nuvem ✓');
        } catch (e) {
            notesDirty = true;
            setNotesStatus('Sem conexão — salvo neste computador. Será enviado quando a conexão voltar.');
        }
    }

    window.addEventListener('online', () => { if (notesOwner) { notesDirty = true; flushNotesNow(); } });
    window.addEventListener('pagehide', () => { if (notesDirty) flushNotesNow(); });

    /* ===================== ADMINISTRAÇÃO: TEXTOS, LINKS, DOCUMENTOS E ÓRGÃOS =====================
       Os administradores podem alterar os textos dos modelos, os links de Utilidades, os Documentos
       e a lista de órgãos. Tudo fica salvo na planilha (abas Modelos, Links e Orgaos).
       Enquanto a planilha não tiver nada salvo, vale o que está escrito neste arquivo e no index.html. */
    const CONFIG_CACHE_KEY = 'config_remota';
    const CHECK_TOKEN = '{Tipos de Cadastro}';
    let remoteConfig = { modelos: {}, links: null, orgaos: null, novos: [], usuarios: null, equipe: null };
    let staticLists = null;       // listas originais do index.html
    let listsRendered = false;    // true depois que as listas foram montadas a partir da planilha
    let editorKey = '';           // modelo aberto no editor (sys|mod)
    let admRows = { util: [], docs: [] };

    // O servidor confere as permissões de novo em cada ação
    function isAdmin() { return getPerfis().includes('Administrador'); }
    function isChefe() { return getPerfis().includes('Chefe'); }
    function canAccessAdmin() { return isAdmin() || isChefe(); }

    // Trecho que existe em b e não em a (usado para achar o bloco das caixas de seleção)
    function diffMiddle(a, b) {
        const max = Math.min(a.length, b.length);
        let p = 0;
        while (p < max && a[p] === b[p]) p++;
        let s = 0;
        while (s < max - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
        let ins = b.slice(p, b.length - s);
        // alinha o trecho o mais à esquerda possível (ex.: logo depois de "internet.")
        while (p > 0 && ins && a[p - 1] === ins[ins.length - 1]) { ins = a[p - 1] + ins.slice(0, -1); p--; }
        return { pos: p, inserted: ins };
    }

    // Texto original do modelo (do código), com os campos no formato {Nome do campo}
    function codeTemplate(sys, mod) {
        const config = database[sys][mod];
        const vals = (config.inputs || []).map(l => '{' + l + '}');
        let t = config.fn(vals, []);
        if (config.checkboxes && config.checkboxes.length) {
            const d = diffMiddle(t, config.fn(vals, [config.checkboxes[0]]));
            t = t.slice(0, d.pos) + CHECK_TOKEN + t.slice(d.pos);
        }
        return t;
    }

    // Monta a resposta: usa o texto salvo na planilha, se houver; senão, o texto do código
    function renderModel(sys, mod, values, checked) {
        const config = database[sys][mod];
        const o = remoteConfig.modelos && remoteConfig.modelos[sys + '|' + mod];
        if (!o || typeof o.texto !== 'string') return config.fn(values, checked);
        let t = o.texto;
        (config.inputs || []).forEach((label, i) => { t = t.split('{' + label + '}').join(values[i]); });
        if (config.checkboxes && config.checkboxes.length) {
            const d = diffMiddle(config.fn(values, []), config.fn(values, checked || []));
            t = t.split(CHECK_TOKEN).join(d.inserted);
        }
        return t;
    }

    // Só aceita http(s) ou caminhos do próprio site (ex.: documentos/arquivo.pdf)
    function validLink(u) {
        u = String(u || '').trim();
        if (!u) return false;
        if (/^https?:\/\//i.test(u)) return true;
        return !/^[a-z][a-z0-9+.\-]*:/i.test(u) && !/^\/\//.test(u);
    }

    function captureStaticLists() {
        const utilidades = [], documentos = [];
        document.querySelectorAll('#utilidades-models .model-btn').forEach(el => {
            const a = el.querySelector('a[href]');
            const nome = (el.firstChild && el.firstChild.textContent || '').trim();
            if (a && nome) utilidades.push({ nome, url: a.getAttribute('href'), arquivo: '' });
        });
        document.querySelectorAll('#documentos-models a.model-btn').forEach(a => {
            documentos.push({ nome: a.textContent.trim(), url: a.getAttribute('href'), arquivo: a.getAttribute('download') || '' });
        });
        const orgaos = Array.from(document.querySelectorAll('#lista-orgaos option')).map(o => o.value);
        staticLists = { links: { utilidades, documentos }, orgaos };
    }

    function renderLinkLists(links) {
        const util = document.getElementById('utilidades-models');
        util.innerHTML = '';
        (links.utilidades || []).forEach(l => {
            if (!validLink(l.url)) return;
            const d = document.createElement('div');
            d.className = 'model-btn';
            d.onclick = () => toggleLink(d);
            d.appendChild(document.createTextNode(l.nome + ' '));
            const opts = document.createElement('div');
            opts.className = 'link-options';
            const a = document.createElement('a');
            a.href = l.url;
            a.target = '_blank';
            a.rel = 'noopener';
            a.className = 'opt-btn';
            a.textContent = 'Acessar';
            const b = document.createElement('button');
            b.className = 'opt-btn';
            b.textContent = 'Copiar';
            b.onclick = () => copyLink(l.url);
            opts.append(a, b);
            d.appendChild(opts);
            util.appendChild(d);
        });

        const docs = document.getElementById('documentos-models');
        docs.innerHTML = '';
        (links.documentos || []).forEach(l => {
            if (!validLink(l.url)) return;
            const a = document.createElement('a');
            a.href = l.url;
            a.className = 'model-btn';
            a.textContent = l.nome;
            if (/^https?:\/\//i.test(l.url)) { a.target = '_blank'; a.rel = 'noopener'; }
            else a.setAttribute('download', l.arquivo || '');
            docs.appendChild(a);
        });
    }

    function renderOrgaos(lista) {
        const dl = document.getElementById('lista-orgaos');
        dl.innerHTML = '';
        (lista || []).forEach(v => {
            const o = document.createElement('option');
            o.value = v;
            dl.appendChild(o);
        });
    }

    /* ---------- Respostas novas (criadas na Administração) ---------- */

    let customKeys = []; // chaves das respostas novas que estão na tela

    function applyCustomModels(novos) {
        const before = {};
        customKeys.forEach(k => {
            const [s, m] = k.split('|');
            if (database[s] && database[s][m]) before[k] = JSON.stringify([database[s][m].inputs, database[s][m].multiline]);
            if (database[s]) delete database[s][m];
            const b = document.querySelector(`#${s}-models .model-btn[data-custom="${k}"]`);
            if (b) b.remove();
        });
        customKeys = [];
        (novos || []).forEach(n => {
            const [s, m] = String(n.chave).split('|');
            if (!database[s] || s !== n.sistema || !/^n_[a-z0-9]+$/.test(m || '') || database[s][m]) return;
            const campos = Array.isArray(n.campos) ? n.campos : [];
            database[s][m] = {
                custom: true,
                inputs: campos.map(c => String(c.label)),
                multiline: campos.map(c => !!c.multilinha),
                fn: () => '' // o texto vem da planilha (ver renderModel)
            };
            const btn = document.createElement('button');
            btn.className = 'model-btn';
            btn.dataset.custom = n.chave;
            btn.setAttribute('onclick', `selectModel('${s}', '${m}', this)`);
            btn.textContent = n.nome;
            const box = document.getElementById(`${s}-models`);
            if (box) box.appendChild(btn);
            customKeys.push(n.chave);
        });
        // Se a resposta aberta na tela foi alterada ou excluída, atualiza a tela
        const k = currentSystem + '|' + currentModel;
        if (currentModel && k in before) {
            const cfg = database[currentSystem][currentModel];
            const btn = document.querySelector(`#${currentSystem}-models .model-btn[data-custom="${k}"]`);
            if (!cfg) {
                currentModel = '';
                lastGenerated = '';
                document.getElementById('input-area').classList.add('hidden');
                document.getElementById('preview').value = '';
            } else if (JSON.stringify([cfg.inputs, cfg.multiline]) !== before[k]) {
                selectModel(currentSystem, currentModel, btn);
            } else if (btn) {
                btn.classList.add('active');
            }
        }
    }

    function applyRemoteConfig(data) {
        remoteConfig = { modelos: data.modelos || {}, links: data.links || null, orgaos: data.orgaos || null, novos: data.novos || [], usuarios: data.usuarios || null, equipe: data.equipe || null };
        if (data.usuario && session && data.usuario.login === getLogin()) { session.usuario = data.usuario; saveSession(session); }
        applyCustomModels(remoteConfig.novos);
        updateAttendantButton();
        updateAdminUI();
        if (remoteConfig.links || listsRendered) renderLinkLists(remoteConfig.links || staticLists.links);
        if (remoteConfig.orgaos || listsRendered) renderOrgaos(remoteConfig.orgaos ? remoteConfig.orgaos.lista : staticLists.orgaos);
        if (remoteConfig.links || remoteConfig.orgaos) listsRendered = true;
        searchIndex = null;
        // Atualiza a resposta na tela, a menos que a pessoa já tenha editado o texto
        const preview = document.getElementById('preview');
        if (currentModel && database[currentSystem] && database[currentSystem][currentModel] && preview.value === lastGenerated) updatePreview();
    }

    function loadCachedConfig() {
        try {
            const c = JSON.parse(localStorage.getItem(CONFIG_CACHE_KEY) || 'null');
            if (c && c.ok && session && c.usuario && c.usuario.login === getLogin()) applyRemoteConfig(c);
        } catch (e) {}
    }

    async function refreshConfig() {
        if (!session) return remoteConfig;
        const data = await apiGet({ acao: 'config' });
        try { localStorage.setItem(CONFIG_CACHE_KEY, JSON.stringify(data)); } catch (e) {}
        applyRemoteConfig(data);
        return data;
    }

    function updateAdminUI() {
        const pode = canAccessAdmin();
        const navBtn = document.getElementById('btn-admin');
        if (navBtn) navBtn.classList.toggle('hidden', !pode);
        // Chefe vê só Painel e Relatórios; Administrador vê tudo
        document.querySelectorAll('.adm-tab[data-admin-only]').forEach(b => b.classList.toggle('hidden', !isAdmin()));
        if (!pode && currentSystem === 'admin') showSystem('sei');
        else if (currentSystem === 'admin' && !isAdmin() && ADMIN_ONLY_PANES.includes(adminPane)) showAdminPane('painel');
    }

    // Envia uma alteração e confere, relendo a planilha, se ela foi gravada
    async function sendAdmin(body, check, okMsg, statusEl) {
        statusEl.textContent = 'Salvando...';
        try {
            try { await api(body); }
            catch (e) {
                statusEl.textContent = e.status ? 'Não foi possível salvar: ' + e.message + '.' : 'Erro de conexão. Verifique a internet e tente de novo.';
                return false;
            }
            const cfg = await refreshConfig();
            const ok = check(cfg);
            statusEl.textContent = ok ? okMsg : 'Não foi possível confirmar o salvamento. Tente de novo.';
            return ok;
        } catch (e) {
            statusEl.textContent = 'Erro de conexão. Verifique a internet e tente de novo.';
            return false;
        }
    }

    function sameText(a, b) {
        const n = s => String(s || '').replace(/\r\n/g, '\n').trim();
        return n(a) === n(b);
    }

    /* ---------- Editor de respostas (aba Administração) ----------
       Respostas do sistema: só o texto pode ser alterado (e voltar ao original).
       Respostas novas: nome do botão, campos e texto; podem ser excluídas. */

    let editorLoadedSnap = '';   // como estava o editor ao abrir (para saber se há alterações)
    let editorIsCustom = false;  // resposta nova (criada na Administração)
    let editorIsNew = false;     // resposta nova ainda não salva
    let defRows = [];            // campos da resposta nova: { label, multilinha }
    const NEW_TEXT = 'Prezado(a),\n\n\n\nEstamos à disposição para quaisquer dúvidas ou informações adicionais.';

    function savedModelText(sys, mod) {
        const o = remoteConfig.modelos[sys + '|' + mod];
        return o ? o.texto : codeTemplate(sys, mod);
    }

    function editorSnapshot() {
        const n = s => String(s || '').replace(/\r\n/g, '\n').trim();
        return JSON.stringify([
            n(document.getElementById('me-text').value),
            editorIsCustom ? n(document.getElementById('me-name').value) : '',
            editorIsCustom ? defRows.map(r => [r.label.trim(), !!r.multilinha]) : []
        ]);
    }

    function editorHasChanges() {
        return !!editorKey && editorSnapshot() !== editorLoadedSnap;
    }

    // Campos que podem aparecer no texto, no formato {Nome do campo}
    function editorTokens() {
        if (!editorKey) return [];
        if (editorIsCustom) return defRows.map(r => r.label.trim()).filter(Boolean).map(l => '{' + l + '}');
        const [sys, mod] = editorKey.split('|');
        const config = database[sys][mod];
        const tokens = (config.inputs || []).map(l => '{' + l + '}');
        if (config.checkboxes && config.checkboxes.length) tokens.push(CHECK_TOKEN);
        return tokens;
    }

    // Preenche as listas de Sistema e Modelo (marca respostas alteradas e novas)
    function fillEditorSelects(sys, mod) {
        const selSys = document.getElementById('me-sys');
        selSys.innerHTML = '';
        Object.keys(database).forEach(s => {
            const o = document.createElement('option');
            o.value = s;
            const ms = Object.keys(database[s]);
            const novas = ms.filter(m => database[s][m].custom).length;
            const alterados = ms.filter(m => !database[s][m].custom && remoteConfig.modelos[s + '|' + m]).length;
            const extra = [];
            if (alterados) extra.push(`${alterados} alterado${alterados > 1 ? 's' : ''}`);
            if (novas) extra.push(`${novas} nova${novas > 1 ? 's' : ''}`);
            o.textContent = (SYSTEM_NAMES[s] || s) + (extra.length ? ` (${extra.join(', ')})` : '');
            selSys.appendChild(o);
        });
        selSys.value = sys;
        const selMod = document.getElementById('me-mod');
        selMod.innerHTML = '';
        Object.keys(database[sys]).forEach(m => {
            const o = document.createElement('option');
            o.value = m;
            const c = database[sys][m];
            o.textContent = getModelLabel(sys, m) + (c.custom ? ' • nova' : (remoteConfig.modelos[sys + '|' + m] ? ' • alterado' : ''));
            selMod.appendChild(o);
        });
        if (editorIsNew) {
            const o = document.createElement('option');
            o.value = '__nova';
            o.textContent = '➕ Nova resposta (ainda não salva)';
            selMod.appendChild(o);
            selMod.value = '__nova';
        } else {
            selMod.value = database[sys][mod] ? mod : Object.keys(database[sys])[0];
        }
    }

    function confirmDiscard() {
        return !editorHasChanges() || confirm('Há alterações não salvas. Descartar?');
    }

    function onEditorSystemChange() {
        const sys = document.getElementById('me-sys').value;
        if (editorIsNew) {
            // resposta nova ainda não salva: só muda o sistema onde ela será criada
            editorKey = sys + '|' + editorKey.split('|')[1];
            fillEditorSelects(sys, null);
            document.getElementById('me-title').textContent = `${SYSTEM_NAMES[sys] || sys} › Nova resposta`;
            return;
        }
        if (!confirmDiscard()) { document.getElementById('me-sys').value = editorKey.split('|')[0]; return; }
        openModelEditor(sys, Object.keys(database[sys])[0]);
    }

    function onEditorModelChange() {
        const sys = document.getElementById('me-sys').value;
        const mod = document.getElementById('me-mod').value;
        if (mod === '__nova') return;
        if (!confirmDiscard()) {
            document.getElementById('me-mod').value = editorIsNew ? '__nova' : editorKey.split('|')[1];
            return;
        }
        openModelEditor(sys, mod);
    }

    function discardModelEdits() {
        if (!editorKey) return;
        if (editorIsNew) { startNewResponse(true); }
        else {
            const [sys, mod] = editorKey.split('|');
            openModelEditor(sys, mod);
        }
        document.getElementById('me-status').textContent = 'Alterações descartadas.';
    }

    // Mostra/esconde o que só vale para respostas novas ou só para as do sistema
    function setEditorMode() {
        document.getElementById('me-def').classList.toggle('hidden', !editorIsCustom);
        document.getElementById('me-restore').classList.toggle('hidden', editorIsCustom);
        document.getElementById('me-delete').classList.toggle('hidden', !editorIsCustom || editorIsNew);
        document.getElementById('me-versions').classList.toggle('hidden', editorIsNew);
        document.getElementById('me-status').textContent = '';
        const det = document.getElementById('me-versions');
        det.open = false;
        delete det.dataset.loaded;
        document.getElementById('me-versions-list').innerHTML = '';
    }

    function openModelEditor(sys, mod) {
        if (!isAdmin() || !database[sys] || !database[sys][mod]) return;
        const config = database[sys][mod];
        editorKey = sys + '|' + mod;
        editorIsNew = false;
        editorIsCustom = !!config.custom;
        defRows = editorIsCustom ? config.inputs.map((l, i) => ({ label: l, multilinha: !!(config.multiline && config.multiline[i]) })) : [];
        document.getElementById('me-name').value = editorIsCustom ? getModelLabel(sys, mod) : '';
        fillEditorSelects(sys, mod);
        document.getElementById('me-title').textContent = `${SYSTEM_NAMES[sys] || sys} › ${getModelLabel(sys, mod)}`;
        updateEditorInfo();
        document.getElementById('me-text').value = savedModelText(sys, mod);
        setEditorMode();
        renderDefRows();
        editorLoadedSnap = editorSnapshot();
    }

    // force = true: recomeça a resposta nova do zero (botão Descartar)
    function startNewResponse(force) {
        if (!force && !confirmDiscard()) return;
        const sys = document.getElementById('me-sys').value || 'sei';
        editorKey = sys + '|n_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        editorIsNew = true;
        editorIsCustom = true;
        defRows = [];
        document.getElementById('me-name').value = '';
        fillEditorSelects(sys, null);
        document.getElementById('me-title').textContent = `${SYSTEM_NAMES[sys] || sys} › Nova resposta`;
        document.getElementById('me-info').textContent = 'Ainda não salva';
        document.getElementById('me-text').value = NEW_TEXT;
        setEditorMode();
        renderDefRows();
        editorLoadedSnap = editorSnapshot();
        document.getElementById('me-name').focus();
    }

    // Lista de campos da resposta nova (nome, várias linhas, subir/descer/remover)
    function renderDefRows() {
        const box = document.getElementById('me-def-rows');
        box.innerHTML = '';
        defRows.forEach((r, i) => {
            const row = document.createElement('div');
            row.className = 'adm-row';
            const inp = document.createElement('input');
            inp.type = 'text';
            inp.className = 'input-text adm-nome';
            inp.placeholder = 'Nome do campo (ex.: Usuário)';
            inp.maxLength = 60;
            inp.value = r.label;
            let antes = r.label;
            inp.onfocus = () => { antes = r.label.trim(); };
            inp.oninput = () => { r.label = inp.value; inp.classList.remove('adm-invalid'); renderEditorChips(); checkEditorFields(); };
            // ao renomear um campo, troca também no texto: {Antigo} -> {Novo}
            inp.onchange = () => {
                const novo = r.label.trim();
                const area = document.getElementById('me-text');
                if (antes && novo && antes !== novo && !/[{}]/.test(novo)) {
                    area.value = area.value.split('{' + antes + '}').join('{' + novo + '}');
                }
                antes = novo;
                checkEditorFields();
            };
            const lab = document.createElement('label');
            lab.className = 'me-multi';
            const chk = document.createElement('input');
            chk.type = 'checkbox';
            chk.checked = !!r.multilinha;
            chk.onchange = () => { r.multilinha = chk.checked; };
            lab.append(chk, document.createTextNode(' várias linhas'));
            const btn = (txt, title, fn, disabled) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'adm-mini';
                b.textContent = txt;
                b.title = title;
                b.disabled = !!disabled;
                b.onclick = fn;
                return b;
            };
            row.append(inp, lab,
                btn('↑', 'Subir', () => { [defRows[i - 1], defRows[i]] = [defRows[i], defRows[i - 1]]; renderDefRows(); }, i === 0),
                btn('↓', 'Descer', () => { [defRows[i + 1], defRows[i]] = [defRows[i], defRows[i + 1]]; renderDefRows(); }, i === defRows.length - 1),
                btn('✕', 'Remover campo', () => { defRows.splice(i, 1); renderDefRows(); }));
            box.appendChild(row);
        });
        document.getElementById('me-def-add').disabled = defRows.length >= 10;
        renderEditorChips();
        checkEditorFields();
    }

    function addDefRow() {
        if (defRows.length >= 10) return;
        defRows.push({ label: '', multilinha: false });
        renderDefRows();
        const last = document.querySelector('#me-def-rows .adm-row:last-child .adm-nome');
        if (last) last.focus();
    }

    // Botões com os campos, para inserir no texto
    function renderEditorChips() {
        const fields = document.getElementById('me-fields');
        fields.innerHTML = '';
        const tokens = editorTokens();
        if (!tokens.length) {
            const p = document.createElement('span');
            p.className = 'me-nofields';
            p.textContent = editorIsCustom ? 'Sem campos: a resposta sai sempre igual. Adicione campos acima se precisar.' : 'Este modelo não tem campos para preencher.';
            fields.appendChild(p);
        }
        tokens.forEach(t => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'me-field';
            b.textContent = t;
            b.title = 'Clique para inserir no texto';
            b.onclick = () => insertAtCursor(document.getElementById('me-text'), t);
            fields.appendChild(b);
        });
    }

    function updateEditorInfo() {
        const o = remoteConfig.modelos[editorKey];
        const [sys, mod] = editorKey.split('|');
        const custom = database[sys] && database[sys][mod] && database[sys][mod].custom;
        document.getElementById('me-info').textContent = o
            ? `${custom ? 'Resposta nova. Última alteração do texto' : 'Texto alterado'} por ${o.por || '—'} em ${formatDateTime(o.em)}`
            : 'Usando o texto original do sistema';
    }

    function insertAtCursor(area, text) {
        const s = area.selectionStart, e = area.selectionEnd;
        area.value = area.value.slice(0, s) + text + area.value.slice(e);
        area.selectionStart = area.selectionEnd = s + text.length;
        area.focus();
        checkEditorFields();
    }

    // Avisa se algum campo não aparece no texto (o que for digitado nele não sairia na resposta)
    function checkEditorFields() {
        const warn = document.getElementById('me-warn');
        if (!editorKey) { warn.textContent = ''; return; }
        const txt = document.getElementById('me-text').value;
        const missing = editorTokens().filter(t => !txt.includes(t));
        warn.textContent = missing.length
            ? `Atenção: ${missing.join(', ')} não aparece no texto. O que for preenchido nesse campo não vai sair na resposta.`
            : '';
    }

    async function saveModelText() {
        if (editorIsCustom) return saveCustomResponse();
        const key = editorKey;
        if (!key) return;
        const texto = document.getElementById('me-text').value;
        const st = document.getElementById('me-status');
        if (!texto.trim()) { st.textContent = 'O texto não pode ficar vazio.'; return; }
        const ok = await sendAdmin({ acao: 'modelo', chave: key, texto },
            cfg => cfg.modelos && cfg.modelos[key] && sameText(cfg.modelos[key].texto, texto),
            'Texto salvo ✓ Já vale para toda a equipe (quem estiver com o site aberto verá ao recarregar).', st);
        if (ok && editorKey === key) {
            const [sys, mod] = key.split('|');
            openModelEditor(sys, mod);
            st.textContent = 'Texto salvo ✓ Já vale para toda a equipe (quem estiver com o site aberto verá ao recarregar).';
        }
    }

    async function saveCustomResponse() {
        const key = editorKey;
        const [sys, mod] = key.split('|');
        const st = document.getElementById('me-status');
        const nameEl = document.getElementById('me-name');
        const nome = nameEl.value.trim();
        const texto = document.getElementById('me-text').value;
        if (!nome) { st.textContent = 'Dê um nome para o botão da resposta.'; nameEl.classList.add('adm-invalid'); nameEl.focus(); return; }
        nameEl.classList.remove('adm-invalid');
        const inputs = document.querySelectorAll('#me-def-rows .adm-nome');
        const vistos = new Set();
        let erro = '';
        defRows.forEach((r, i) => {
            const l = r.label.trim();
            let bad = '';
            if (!l) bad = 'Todo campo precisa de um nome (ou remova o campo vazio).';
            else if (/[{}]/.test(l)) bad = 'O nome do campo não pode ter { ou }.';
            else if (vistos.has(l)) bad = 'Há dois campos com o mesmo nome.';
            vistos.add(l);
            if (bad) { erro = erro || bad; if (inputs[i]) inputs[i].classList.add('adm-invalid'); }
        });
        if (erro) { st.textContent = erro; return; }
        if (!texto.trim()) { st.textContent = 'O texto não pode ficar vazio.'; return; }
        const campos = defRows.map(r => ({ label: r.label.trim(), multilinha: !!r.multilinha }));
        const foiNova = editorIsNew;
        const ok = await sendAdmin({ acao: 'resposta', chave: key, sistema: sys, nome, campos, texto },
            cfg => (cfg.novos || []).some(n => n.chave === key && n.nome === nome && JSON.stringify(n.campos) === JSON.stringify(campos))
                && cfg.modelos && cfg.modelos[key] && sameText(cfg.modelos[key].texto, texto),
            '', st);
        if (ok && editorKey === key) {
            openModelEditor(sys, mod);
            st.textContent = foiNova
                ? `Resposta criada ✓ O botão "${nome}" já aparece em ${SYSTEM_NAMES[sys] || sys} (quem estiver com o site aberto verá ao recarregar).`
                : 'Resposta salva ✓ Já vale para toda a equipe (quem estiver com o site aberto verá ao recarregar).';
        }
    }

    async function deleteCustomResponse() {
        if (!editorIsCustom || editorIsNew) return;
        const key = editorKey;
        const [sys, mod] = key.split('|');
        const nome = getModelLabel(sys, mod);
        if (!confirm(`Excluir a resposta "${nome}"? O botão some para toda a equipe. O histórico de uso e as versões do texto continuam guardados na planilha.`)) return;
        const st = document.getElementById('me-status');
        const ok = await sendAdmin({ acao: 'resposta_excluir', chave: key },
            cfg => !(cfg.novos || []).some(n => n.chave === key), '', st);
        if (ok) {
            openModelEditor(sys, Object.keys(database[sys])[0]);
            document.getElementById('me-status').textContent = `Resposta "${nome}" excluída ✓`;
        }
    }

    async function restoreModelDefault() {
        const key = editorKey;
        if (!key || editorIsCustom) return;
        if (!confirm('Voltar este modelo ao texto original do sistema? As versões anteriores continuam guardadas.')) return;
        const st = document.getElementById('me-status');
        const ok = await sendAdmin({ acao: 'modelo', chave: key, padrao: true },
            cfg => !(cfg.modelos && cfg.modelos[key]),
            '', st);
        if (ok && editorKey === key) {
            const [sys, mod] = key.split('|');
            openModelEditor(sys, mod);
            st.textContent = 'Texto original restaurado ✓';
        }
    }

    function resetVersions() {
        const det = document.getElementById('me-versions');
        delete det.dataset.loaded;
        document.getElementById('me-versions-list').innerHTML = '';
        if (det.open) loadVersions();
    }

    async function loadVersions() {
        const det = document.getElementById('me-versions');
        if (det.dataset.loaded || !editorKey) return;
        det.dataset.loaded = '1';
        const key = editorKey;
        const list = document.getElementById('me-versions-list');
        list.textContent = 'Carregando...';
        try {
            const data = await apiGet({ acao: 'versoes', chave: key });
            if (editorKey !== key) return;
            list.innerHTML = '';
            if (!data.versoes.length) { list.textContent = 'Nenhuma alteração salva ainda. O texto atual é o original do sistema.'; return; }
            data.versoes.forEach((v, i) => {
                const item = document.createElement('div');
                item.className = 'me-version';
                const head = document.createElement('div');
                head.className = 'me-version-head';
                const label = document.createElement('span');
                label.textContent = `${formatDateTime(v.em)} · ${v.por || '—'}` + (v.padrao ? ' · voltou ao texto original' : '') + (i === 0 ? ' (atual)' : '');
                const use = document.createElement('button');
                use.type = 'button';
                use.className = 'me-secondary';
                use.textContent = 'Usar este texto';
                use.onclick = () => {
                    const [sys, mod] = key.split('|');
                    document.getElementById('me-text').value = v.padrao ? codeTemplate(sys, mod) : v.texto;
                    checkEditorFields();
                    document.getElementById('me-status').textContent = 'Texto carregado no editor. Clique em "Salvar texto" para aplicar.';
                };
                head.append(label, use);
                item.appendChild(head);
                if (!v.padrao) {
                    const pre = document.createElement('div');
                    pre.className = 'hist-text';
                    pre.textContent = v.texto;
                    pre.title = 'Clique para expandir/recolher';
                    pre.onclick = () => pre.classList.toggle('expanded');
                    item.appendChild(pre);
                }
                list.appendChild(item);
            });
        } catch (e) {
            list.textContent = 'Não foi possível carregar as versões.';
            delete det.dataset.loaded;
        }
    }

    /* ---------- Aba Administração: links, documentos e órgãos ---------- */

    function adminInfo(o) {
        return o && o.em ? `Última alteração: ${o.por || '—'}, em ${formatDateTime(o.em)}` : 'Ainda não alterado: usando a lista original do site.';
    }

    // Ao abrir a aba: o editor de textos começa no último modelo usado na tela de respostas
    async function openAdminPanel() {
        const prevSys = adminLastSystem, prevMod = adminLastModel;
        const stL = document.getElementById('adm-links-status');
        const stO = document.getElementById('adm-orgaos-status');
        stL.textContent = stO.textContent = 'Carregando...';
        try { await refreshConfig(); stL.textContent = stO.textContent = ''; }
        catch (e) { stL.textContent = stO.textContent = 'Sem conexão: mostrando a última versão conhecida.'; }
        fillAdminPanel();
        if (isAdmin() && !editorHasChanges()) {
            const sys = database[prevSys] ? prevSys : 'sei';
            const mod = database[sys][prevMod] ? prevMod : Object.keys(database[sys])[0];
            openModelEditor(sys, mod);
        }
        showAdminPane(adminPane);
    }

    // Último sistema/modelo usado fora da Administração (para abrir o editor já nele)
    let adminLastSystem = 'sei', adminLastModel = '';

    function fillAdminPanel() {
        const links = remoteConfig.links || staticLists.links;
        admRows.util = (links.utilidades || []).map(l => ({ nome: l.nome, url: l.url, arquivo: '' }));
        admRows.docs = (links.documentos || []).map(l => ({ nome: l.nome, url: l.url, arquivo: l.arquivo || '' }));
        renderAdmList('util');
        renderAdmList('docs');
        document.getElementById('adm-links-info').textContent = adminInfo(remoteConfig.links);
        document.getElementById('adm-orgaos').value = (remoteConfig.orgaos ? remoteConfig.orgaos.lista : staticLists.orgaos).join('\n');
        document.getElementById('adm-orgaos-info').textContent = adminInfo(remoteConfig.orgaos);
    }

    function renderAdmList(kind) {
        const box = document.getElementById(kind === 'util' ? 'adm-util' : 'adm-docs');
        box.innerHTML = '';
        const rows = admRows[kind];
        rows.forEach((r, i) => {
            const row = document.createElement('div');
            row.className = 'adm-row';
            const mk = (field, ph, cls) => {
                const inp = document.createElement('input');
                inp.type = 'text';
                inp.className = 'input-text ' + cls;
                inp.placeholder = ph;
                inp.value = r[field];
                inp.oninput = () => { r[field] = inp.value; inp.classList.remove('adm-invalid'); };
                return inp;
            };
            row.appendChild(mk('nome', 'Nome', 'adm-nome'));
            row.appendChild(mk('url', kind === 'util' ? 'https://...' : 'documentos/arquivo.pdf ou https://...', 'adm-url'));
            if (kind === 'docs') row.appendChild(mk('arquivo', 'Nome ao baixar (opcional)', 'adm-arquivo'));
            const btn = (txt, title, fn, disabled) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'adm-mini';
                b.textContent = txt;
                b.title = title;
                b.disabled = !!disabled;
                b.onclick = fn;
                return b;
            };
            row.appendChild(btn('↑', 'Subir', () => { [rows[i - 1], rows[i]] = [rows[i], rows[i - 1]]; renderAdmList(kind); }, i === 0));
            row.appendChild(btn('↓', 'Descer', () => { [rows[i + 1], rows[i]] = [rows[i], rows[i + 1]]; renderAdmList(kind); }, i === rows.length - 1));
            row.appendChild(btn('✕', 'Remover', () => { rows.splice(i, 1); renderAdmList(kind); }));
            box.appendChild(row);
        });
    }

    function admAddRow(kind) {
        admRows[kind].push({ nome: '', url: '', arquivo: '' });
        renderAdmList(kind);
        const box = document.getElementById(kind === 'util' ? 'adm-util' : 'adm-docs');
        const last = box.querySelector('.adm-row:last-child .adm-nome');
        if (last) last.focus();
    }

    async function saveLinks() {
        const st = document.getElementById('adm-links-status');
        let bad = false;
        const pick = kind => {
            const box = document.getElementById(kind === 'util' ? 'adm-util' : 'adm-docs');
            const rowsEl = box.querySelectorAll('.adm-row');
            const out = [];
            admRows[kind].forEach((r, i) => {
                const nome = r.nome.trim(), url = r.url.trim();
                if (!nome && !url) return; // linha vazia: ignora
                if (!nome || !validLink(url)) {
                    bad = true;
                    const inp = rowsEl[i] && rowsEl[i].querySelector(nome ? '.adm-url' : '.adm-nome');
                    if (inp) inp.classList.add('adm-invalid');
                    return;
                }
                out.push({ nome, url, arquivo: (r.arquivo || '').trim() });
            });
            return out;
        };
        const utilidades = pick('util');
        const documentos = pick('docs');
        if (bad) { st.textContent = 'Corrija os campos marcados em vermelho: todo item precisa de nome e de um endereço válido (https://... ou documentos/...).'; return; }
        if (!utilidades.length || !documentos.length) { st.textContent = 'As listas não podem ficar vazias.'; return; }
        const ok = await sendAdmin({ acao: 'links', utilidades, documentos },
            cfg => cfg.links && cfg.links.utilidades.length === utilidades.length && cfg.links.documentos.length === documentos.length,
            'Links e documentos salvos ✓', st);
        if (ok) fillAdminPanel();
    }

    async function saveOrgaos() {
        const st = document.getElementById('adm-orgaos-status');
        const lista = document.getElementById('adm-orgaos').value.split(/\r?\n/).filter(l => l.trim());
        if (!lista.length) { st.textContent = 'A lista não pode ficar vazia.'; return; }
        const ok = await sendAdmin({ acao: 'orgaos', orgaos: lista },
            cfg => cfg.orgaos && cfg.orgaos.lista.length === lista.length,
            'Lista de órgãos salva ✓', st);
        if (ok) fillAdminPanel();
    }

    /* ===================== ADMINISTRAÇÃO: ABAS, USUÁRIOS, PAINEL E RELATÓRIOS ===================== */
    const ADMIN_ONLY_PANES = ['respostas', 'links', 'orgaos', 'usuarios'];
    let adminPane = 'painel';

    function showAdminPane(pane) {
        if (ADMIN_ONLY_PANES.includes(pane) && !isAdmin()) pane = 'painel';
        adminPane = pane;
        document.querySelectorAll('#admin-models .adm-tab').forEach(b => b.classList.toggle('active', b.dataset.pane === pane));
        document.querySelectorAll('#admin-models .adm-pane').forEach(d => d.classList.toggle('hidden', d.dataset.pane !== pane));
        if (pane === 'painel') loadDashboard(false);
        if (pane === 'usuarios') renderUsers();
        if (pane === 'relatorios') onReportTypeChange();
    }

    function el(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) e.textContent = text;
        return e;
    }

    /* ---------- Usuários ---------- */

    function allUsers() { return remoteConfig.usuarios || []; }

    // Sugestão de senha provisória: 6 caracteres fáceis de ditar (sem l/1, O/0)
    function tempPassword() {
        const A = 'abcdefghjkmnpqrstuvwxyz23456789';
        const r = () => crypto.getRandomValues(new Uint32Array(1))[0] % A.length;
        let s = '';
        for (let i = 0; i < 6; i++) s += A[r()];
        return s;
    }

    // Pergunta a senha provisória (já vem com uma sugestão). Mínimo de 4 caracteres, qualquer coisa.
    function askTempPassword(nome) {
        let sugestao = tempPassword();
        while (true) {
            const v = prompt(`Senha provisória para ${nome} (mínimo 4 caracteres).\nPode usar a sugestão ou digitar outra. A senha atual deixa de valer e a pessoa sai do sistema em todos os computadores.`, sugestao);
            if (v === null) return null;
            if (v.length >= 4 && v.length <= 72) return v;
            alert('A senha provisória precisa ter de 4 a 72 caracteres.');
            sugestao = v;
        }
    }

    // Mostra senhas provisórias UMA vez, para quem administra repassar (não ficam guardadas em lugar nenhum)
    function showTempPasswords(lista) {
        const box = document.getElementById('users-senhas');
        box.innerHTML = '';
        if (!lista.length) { box.classList.add('hidden'); return; }
        box.appendChild(el('strong', null, lista.length === 1 ? 'Senha provisória gerada' : `${lista.length} senhas provisórias geradas`));
        box.appendChild(el('p', 'admin-help', 'Anote ou copie agora: elas não aparecem de novo. Cada pessoa vai criar a própria senha no primeiro acesso.'));
        const t = el('table', 'users-table senhas-table');
        lista.forEach(([nome, login, senha]) => {
            const tr = el('tr');
            tr.append(el('td', null, nome), el('td', 'user-login', login), el('td', 'senha-temp', senha));
            t.appendChild(tr);
        });
        box.appendChild(t);
        const acoes = el('div', 'admin-actions');
        const copiar = el('button', 'me-secondary', '📋 Copiar');
        copiar.type = 'button';
        copiar.onclick = () => {
            const txt = lista.map(([nome, login, senha]) => `${nome} — login: ${login} — senha provisória: ${senha}`).join('\n');
            navigator.clipboard.writeText(txt).then(() => { copiar.textContent = 'Copiado ✓'; });
        };
        const fechar = el('button', 'me-secondary', 'Já anotei, esconder');
        fechar.type = 'button';
        fechar.onclick = () => { box.innerHTML = ''; box.classList.add('hidden'); };
        acoes.append(copiar, fechar);
        box.appendChild(acoes);
        box.classList.remove('hidden');
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function senhaStatus(u) {
        if (u.master) return ['🔒 Só ele troca', 'Somente o próprio master troca a senha dele'];
        if (u.bloqueado) return ['⛔ Bloqueado', 'Errou a senha 5 vezes; libera em até 15 minutos (ou gere uma senha provisória)'];
        if (!u.tem_senha) return ['⚠ Sem senha', 'Ainda não consegue entrar: gere uma senha provisória'];
        return ['✔ Definida', u.ultimo_acesso ? 'Último acesso: ' + formatDateTime(u.ultimo_acesso) : 'Ainda não entrou'];
    }

    function renderUsers() {
        const body = document.getElementById('users-body');
        body.innerHTML = '';
        const list = allUsers().slice().sort((a, b) =>
            (b.master === true) - (a.master === true) || (b.ativo !== false) - (a.ativo !== false) || a.nome.localeCompare(b.nome, 'pt-BR'));
        const semSenha = list.filter(u => !u.master && u.ativo !== false && !u.tem_senha).length;
        const btnTodos = document.getElementById('users-gerar-todos');
        btnTodos.textContent = `🔑 Gerar senhas provisórias para quem ainda não tem (${semSenha})`;
        btnTodos.disabled = !semSenha;
        list.forEach(u => {
            const tr = el('tr');
            if (u.ativo === false) tr.className = 'user-inactive';
            const tdNome = el('td', null, u.nome);
            if (u.master) tdNome.appendChild(el('span', 'user-badge', '👑 Master'));
            if (u.login === getLogin()) tdNome.appendChild(el('span', 'user-badge user-me', 'você'));
            tr.append(tdNome, el('td', 'user-login', u.login));
            const boxes = {};
            ['Administrador', 'Atendente', 'Chefe'].forEach(p => {
                const td = el('td', 'user-check');
                const c = document.createElement('input');
                c.type = 'checkbox';
                c.checked = (u.perfis || []).includes(p);
                c.title = p;
                td.appendChild(c);
                tr.appendChild(td);
                boxes[p] = c;
            });
            const tdAtivo = el('td', 'user-check');
            const ativo = document.createElement('input');
            ativo.type = 'checkbox';
            ativo.checked = u.ativo !== false;
            ativo.title = 'Ativo';
            tdAtivo.appendChild(ativo);
            tr.appendChild(tdAtivo);
            const [stTxt, stTitle] = senhaStatus(u);
            const tdSenha = el('td', 'user-senha', stTxt);
            tdSenha.title = stTitle;
            tr.appendChild(tdSenha);
            const tdAcao = el('td', 'user-action');
            if (u.master) {
                Object.values(boxes).concat(ativo).forEach(c => { c.disabled = true; });
                tdAcao.appendChild(el('span', 'user-locked', '🔒 Protegido'));
            } else {
                const btn = el('button', 'me-save user-save', 'Salvar');
                btn.type = 'button';
                btn.disabled = true;
                const changed = () => {
                    const perfis = Object.keys(boxes).filter(p => boxes[p].checked);
                    btn.disabled = JSON.stringify(perfis) === JSON.stringify(u.perfis || []) && ativo.checked === (u.ativo !== false);
                };
                Object.values(boxes).concat(ativo).forEach(c => { c.onchange = changed; });
                btn.onclick = () => saveUserRow(u, Object.keys(boxes).filter(p => boxes[p].checked), ativo.checked);
                const senhaBtn = el('button', 'me-secondary user-pass', '🔑 Senha provisória');
                senhaBtn.type = 'button';
                senhaBtn.title = 'Define uma senha provisória (a pessoa cria a dela no próximo acesso)';
                senhaBtn.disabled = u.ativo === false;
                senhaBtn.onclick = () => resetUserPassword(u);
                tdAcao.append(btn, senhaBtn);
            }
            tr.appendChild(tdAcao);
            body.appendChild(tr);
        });
    }

    async function saveUserRow(u, perfis, ativo) {
        const st = document.getElementById('users-status');
        if (u.login === getLogin() && !perfis.includes('Administrador')
            && !confirm('Você está tirando o seu próprio perfil de Administrador e vai perder o acesso a esta área. Continuar?')) return;
        if (u.login === getLogin() && !ativo
            && !confirm('Você está desativando o seu próprio usuário e não vai mais conseguir entrar. Continuar?')) return;
        const ok = await sendAdmin({ acao: 'usuario', novo: false, usuario: { login: u.login, perfis, ativo } },
            cfg => (cfg.usuarios || []).some(x => x.login === u.login && JSON.stringify(x.perfis) === JSON.stringify(perfis) && x.ativo === ativo),
            `${u.nome}: alterações salvas ✓`, st);
        if (ok) { renderUsers(); updateAdminUI(); }
    }

    async function resetUserPassword(u) {
        const st = document.getElementById('users-status');
        const senha = askTempPassword(u.nome);
        if (senha === null) return;
        st.textContent = 'Salvando...';
        try {
            await api({ acao: 'senha_provisoria', login: u.login, senha });
            st.textContent = '';
            showTempPasswords([[u.nome, u.login, senha]]);
            await refreshConfig();
            renderUsers();
        } catch (e) {
            st.textContent = e.status ? 'Não foi possível gerar: ' + e.message + '.' : 'Erro de conexão.';
        }
    }

    async function generateAllPasswords() {
        const st = document.getElementById('users-status');
        const alvos = allUsers().filter(u => !u.master && u.ativo !== false && !u.tem_senha);
        if (!alvos.length) return;
        if (!confirm(`Gerar senhas provisórias para ${alvos.length} pessoa(s) que ainda não têm senha?`)) return;
        const geradas = [];
        for (let i = 0; i < alvos.length; i++) {
            st.textContent = `Gerando ${i + 1} de ${alvos.length}...`;
            const senha = tempPassword();
            try { await api({ acao: 'senha_provisoria', login: alvos[i].login, senha }); geradas.push([alvos[i].nome, alvos[i].login, senha]); }
            catch (e) { /* segue com os demais */ }
        }
        st.textContent = geradas.length === alvos.length ? '' : `Atenção: ${alvos.length - geradas.length} não puderam ser geradas. Tente de novo.`;
        showTempPasswords(geradas);
        try { await refreshConfig(); } catch (e) {}
        renderUsers();
    }

    async function createUser() {
        const st = document.getElementById('nu-status');
        const loginEl = document.getElementById('nu-login'), nomeEl = document.getElementById('nu-nome');
        const login = loginEl.value.trim().toLowerCase().replace(/@.*$/, '');
        const nome = nomeEl.value.trim().replace(/\s+/g, ' ');
        const perfis = [['Administrador', 'nu-admin'], ['Atendente', 'nu-atendente'], ['Chefe', 'nu-chefe']]
            .filter(([, id]) => document.getElementById(id).checked).map(([p]) => p);
        [loginEl, nomeEl].forEach(e => e.classList.remove('adm-invalid'));
        const senhaEl = document.getElementById('nu-senha');
        senhaEl.classList.remove('adm-invalid');
        const fail = (msg, e) => { st.textContent = msg; if (e) { e.classList.add('adm-invalid'); e.focus(); } };
        if (!/^[a-z0-9._-]{3,60}$/.test(login)) return fail('Login inválido: use o login do SEI (letras minúsculas, números, ponto, hífen ou sublinhado).', loginEl);
        if (!nome) return fail('Informe o nome.', nomeEl);
        if (!perfis.length) return fail('Marque pelo menos um perfil.');
        const users = allUsers();
        if (users.some(x => x.login === login)) return fail('Já existe um usuário com este login.', loginEl);
        if (users.some(x => x.nome.toLowerCase() === nome.toLowerCase())) return fail('Já existe um usuário com este nome.', nomeEl);
        if (senhaEl.value && (senhaEl.value.length < 4 || senhaEl.value.length > 72)) return fail('A senha provisória precisa ter de 4 a 72 caracteres (ou deixe em branco para gerar uma).', senhaEl);
        const senha = senhaEl.value || tempPassword();
        const ok = await sendAdmin({ acao: 'usuario', novo: true, usuario: { login, nome, perfis, ativo: true }, senha },
            cfg => (cfg.usuarios || []).some(x => x.login === login && x.nome === nome),
            `Usuário ${nome} criado ✓`, st);
        if (ok) {
            loginEl.value = '';
            nomeEl.value = '';
            senhaEl.value = '';
            document.getElementById('nu-admin').checked = false;
            document.getElementById('nu-chefe').checked = false;
            document.getElementById('nu-atendente').checked = true;
            renderUsers();
            showTempPasswords([[nome, login, senha]]);
        }
    }

    /* ---------- Período (Painel e Relatórios) ---------- */

    const pad2 = n => String(n).padStart(2, '0');
    const fmtDate = d => `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}`;
    const isoDate = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    const dayKey = ts => isoDate(new Date(ts));
    const fmtNum = n => Number(n).toLocaleString('pt-BR');
    const pct = (a, b) => b ? (a * 100 / b).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%' : '0%';

    function periodRange(pre) {
        const v = document.getElementById(pre + '-period').value;
        const now = new Date();
        const sod = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
        const eod = d => { const x = new Date(d); x.setHours(23, 59, 59, 999); return x; };
        let de, ate = eod(now);
        if (v === 'hoje') de = sod(now);
        else if (['7', '30', '90'].includes(v)) { de = sod(now); de.setDate(de.getDate() - (Number(v) - 1)); }
        else if (v === 'mes') de = new Date(now.getFullYear(), now.getMonth(), 1);
        else if (v === 'mes_ant') { de = new Date(now.getFullYear(), now.getMonth() - 1, 1); ate = eod(new Date(now.getFullYear(), now.getMonth(), 0)); }
        else if (v === 'ano') de = new Date(now.getFullYear(), 0, 1);
        else {
            const a = document.getElementById(pre + '-de').value, b = document.getElementById(pre + '-ate').value;
            if (!a || !b) return { erro: 'Escolha as duas datas.' };
            const [ya, ma, da] = a.split('-').map(Number), [yb, mb, db] = b.split('-').map(Number);
            de = new Date(ya, ma - 1, da);
            ate = eod(new Date(yb, mb - 1, db));
            if (ate < de) return { erro: 'A data final é anterior à inicial.' };
            if ((ate - de) / 86400000 > 400) return { erro: 'Escolha um período de até 400 dias.' };
        }
        return { de, ate, label: fmtDate(de) === fmtDate(ate) ? fmtDate(de) : `${fmtDate(de)} a ${fmtDate(ate)}` };
    }

    function onPeriodChange(pre) {
        const custom = document.getElementById(pre + '-period').value === 'custom';
        document.getElementById(pre + '-custom').classList.toggle('hidden', !custom);
        if (custom) {
            const de = document.getElementById(pre + '-de'), ate = document.getElementById(pre + '-ate');
            if (!ate.value) ate.value = isoDate(new Date());
            if (!de.value) { const d = new Date(); d.setDate(d.getDate() - 29); de.value = isoDate(d); }
        }
        if (pre === 'dash') loadDashboard(false);
    }

    // Dias úteis (seg a sex) entre as datas, sem passar de hoje
    function businessDays(de, ate) {
        const fim = new Date(Math.min(ate.getTime(), Date.now()));
        let n = 0;
        for (const d = new Date(de); d <= fim; d.setDate(d.getDate() + 1)) if (d.getDay() % 6 !== 0) n++;
        return Math.max(n, 1);
    }

    const periodCache = {};
    async function fetchPeriod(range, force) {
        const key = range.de.getTime() + '-' + range.ate.getTime();
        const c = periodCache[key];
        if (!force && c && Date.now() - c.at < 120000) return c.rows;
        await flushMetrics(); // envia o que estiver pendente antes de consultar
        const data = await apiGet({ acao: 'dados', de: range.de.getTime(), ate: range.ate.getTime() });
        periodCache[key] = { rows: data.rows, at: Date.now() };
        return data.rows;
    }

    // rows: [ts, sistema, resposta, atendente, chave, editado]
    function aggregate(rows) {
        const A = { total: rows.length, editadas: 0, sistemas: new Map(), atendentes: new Map(), tipos: new Map(), dias: new Map(), matriz: new Map() };
        const inc = (map, k, ed) => { const o = map.get(k) || { nome: k, total: 0, editadas: 0 }; o.total++; if (ed) o.editadas++; map.set(k, o); };
        rows.forEach(([ts, sis, resp, at, chave, ed]) => {
            if (ed) A.editadas++;
            inc(A.sistemas, sis, ed);
            inc(A.atendentes, at, ed);
            const t = A.tipos.get(chave) || { chave, sistema: sis, resposta: resp, total: 0, editadas: 0, ultimo: 0 };
            t.total++;
            if (ed) t.editadas++;
            if (ts > t.ultimo) { t.ultimo = ts; t.resposta = resp; t.sistema = sis; }
            A.tipos.set(chave, t);
            const dk = dayKey(ts);
            A.dias.set(dk, (A.dias.get(dk) || 0) + 1);
            const m = A.matriz.get(at) || new Map();
            m.set(sis, (m.get(sis) || 0) + 1);
            A.matriz.set(at, m);
        });
        return A;
    }
    const byTotal = map => Array.from(map.values()).sort((a, b) => b.total - a.total || String(a.nome || a.resposta).localeCompare(String(b.nome || b.resposta), 'pt-BR'));

    /* ---------- Gráficos simples (sem bibliotecas) ---------- */

    // Barras horizontais. items: [{ label, value, note }]
    function barList(container, items, limit) {
        container.innerHTML = '';
        if (!items.length) { container.appendChild(el('p', 'dash-empty', 'Nenhum chamado no período.')); return; }
        const max = Math.max(...items.map(i => i.value), 1);
        const total = items.reduce((a, i) => a + i.value, 0);
        const list = el('div', 'bar-list');
        items.forEach((it, idx) => {
            const row = el('div', 'bar-row');
            if (limit && idx >= limit) row.classList.add('bar-extra', 'hidden');
            const lab = el('span', 'bar-label', it.label);
            lab.title = it.label;
            const track = el('div', 'bar-track');
            const fill = el('div', 'bar-fill');
            fill.style.width = (it.value * 100 / max) + '%';
            track.appendChild(fill);
            const val = el('span', 'bar-value', `${fmtNum(it.value)} · ${pct(it.value, total)}`);
            if (it.note) val.title = it.note;
            row.append(lab, track, val);
            list.appendChild(row);
        });
        container.appendChild(list);
        if (limit && items.length > limit) {
            const more = el('button', 'bar-more', `Mostrar todos (${items.length})`);
            more.type = 'button';
            more.onclick = () => {
                const open = more.dataset.open === '1';
                list.querySelectorAll('.bar-extra').forEach(r => r.classList.toggle('hidden', open));
                more.dataset.open = open ? '' : '1';
                more.textContent = open ? `Mostrar todos (${items.length})` : 'Mostrar menos';
            };
            container.appendChild(more);
        }
    }

    // Colunas por dia (fins de semana mais claros)
    function dayChart(container, range, diasMap) {
        container.innerHTML = '';
        const days = [];
        for (const d = new Date(range.de); d <= range.ate; d.setDate(d.getDate() + 1)) days.push(new Date(d));
        const NS = 'http://www.w3.org/2000/svg';
        const W = 900, H = 200, padL = 34, padB = 26, padT = 10;
        const max = Math.max(1, ...days.map(d => diasMap.get(isoDate(d)) || 0));
        const step = (W - padL) / days.length;
        const svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        svg.setAttribute('class', 'day-chart');
        svg.setAttribute('role', 'img');
        const mk = (name, attrs, text) => {
            const e = document.createElementNS(NS, name);
            Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
            if (text != null) e.textContent = text;
            svg.appendChild(e);
            return e;
        };
        [0, 0.5, 1].forEach(f => {
            const y = padT + (H - padT - padB) * (1 - f);
            mk('line', { x1: padL, x2: W, y1: y, y2: y, class: 'dc-grid' });
            mk('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', class: 'dc-axis' }, fmtNum(Math.round(max * f)));
        });
        const every = Math.ceil(days.length / 12);
        days.forEach((d, i) => {
            const v = diasMap.get(isoDate(d)) || 0;
            const h = (H - padT - padB) * v / max;
            const x = padL + i * step + step * 0.15;
            const r = mk('rect', { x, y: H - padB - h, width: Math.max(step * 0.7, 1), height: Math.max(h, v ? 1 : 0),
                class: d.getDay() % 6 === 0 ? 'dc-bar dc-weekend' : 'dc-bar' });
            const t = document.createElementNS(NS, 'title');
            t.textContent = `${fmtDate(d)}: ${v} chamado(s)`;
            r.appendChild(t);
            if (i % every === 0) mk('text', { x: x + step * 0.35, y: H - 8, 'text-anchor': 'middle', class: 'dc-axis' }, `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}`);
        });
        container.appendChild(svg);
    }

    function kpiCards(container, items) {
        container.innerHTML = '';
        items.forEach(([valor, rotulo, dica]) => {
            const c = el('div', 'kpi');
            c.append(el('span', 'kpi-num', valor), el('span', 'kpi-label', rotulo));
            if (dica) c.title = dica;
            container.appendChild(c);
        });
    }

    /* ---------- Painel ---------- */

    let dashRequest = 0;
    async function loadDashboard(force) {
        const st = document.getElementById('dash-status');
        const range = periodRange('dash');
        if (range.erro) { st.textContent = range.erro; return; }
        const req = ++dashRequest;
        st.textContent = 'Carregando...';
        try {
            const rows = await fetchPeriod(range, force);
            if (req !== dashRequest) return;
            const A = aggregate(rows);
            const uteis = businessDays(range.de, range.ate);
            let pico = ['', 0];
            A.dias.forEach((v, k) => { if (v > pico[1]) pico = [k, v]; });
            kpiCards(document.getElementById('dash-kpis'), [
                [fmtNum(A.total), 'Chamados', range.label],
                [(A.total / uteis).toLocaleString('pt-BR', { maximumFractionDigits: 1 }), 'Média por dia útil', `${uteis} dia(s) útil(eis), de segunda a sexta`],
                [fmtNum(A.atendentes.size), 'Atendentes com chamados'],
                [pct(A.editadas, A.total), 'Editados à mão', `${A.editadas} resposta(s) alterada(s) antes de copiar`],
                [pico[1] ? fmtNum(pico[1]) : '–', pico[1] ? 'Pico em ' + pico[0].split('-').reverse().slice(0, 2).join('/') : 'Pico do dia']
            ]);
            barList(document.getElementById('dash-sistemas'), byTotal(A.sistemas).map(s => ({ label: s.nome, value: s.total })));
            barList(document.getElementById('dash-atendentes'), byTotal(A.atendentes).map(s => ({ label: s.nome, value: s.total })), 12);
            barList(document.getElementById('dash-tipos'), byTotal(A.tipos).map(t => ({ label: `${t.sistema} › ${t.resposta}`, value: t.total })), 12);
            dayChart(document.getElementById('dash-dias'), range, A.dias);
            st.textContent = `${range.label} · atualizado às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
        } catch (e) {
            if (req !== dashRequest) return;
            st.textContent = 'Não foi possível carregar os dados. Verifique a conexão e clique em "Atualizar".';
        }
    }

    /* ---------- Relatórios ---------- */

    const REPORT_TITLES = {
        geral: 'Relatório geral de atendimentos',
        atendente: 'Relatório individual do atendente',
        sistema: 'Relatório por sistema',
        equipe: 'Produtividade da equipe',
        qualidade: 'Qualidade dos modelos de resposta'
    };
    let reportFileName = '';

    function onReportTypeChange() {
        const tipo = document.getElementById('rep-tipo').value;
        const sel = document.getElementById('rep-alvo'), lab = document.getElementById('rep-alvo-label');
        const precisa = tipo === 'atendente' || tipo === 'sistema';
        sel.classList.toggle('hidden', !precisa);
        lab.classList.toggle('hidden', !precisa);
        if (!precisa) return;
        const atual = sel.dataset.tipo === tipo ? sel.value : '';
        sel.innerHTML = '';
        sel.dataset.tipo = tipo;
        lab.textContent = tipo === 'atendente' ? 'Atendente' : 'Sistema';
        const opts = tipo === 'atendente'
            ? (remoteConfig.equipe || allUsers()).slice().sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR')).map(u => [u.nome, u.nome + (u.ativo === false ? ' (inativo)' : '')])
            : Object.keys(database).map(s => [SYSTEM_NAMES[s] || s, SYSTEM_NAMES[s] || s]);
        opts.forEach(([v, t]) => { const o = el('option', null, t); o.value = v; sel.appendChild(o); });
        if (atual) sel.value = atual;
    }

    // Tabela com uma coluna de barra opcional. cols: [{ t: título, num: true }], rows: arrays de valores
    function reportTable(cols, rows, barCol, total) {
        const tb = el('table', 'rep-table');
        const thead = el('thead'), trh = el('tr');
        cols.forEach(c => { const th = el('th', c.num ? 'num' : null, c.t); trh.appendChild(th); });
        if (barCol != null) trh.appendChild(el('th', 'rep-barcol', ''));
        thead.appendChild(trh);
        tb.appendChild(thead);
        const tbody = el('tbody');
        const barVal = r => (r.bar != null ? r.bar : Number(r[barCol]) || 0); // r.bar: valor próprio para a barra
        const max = barCol != null ? Math.max(1e-9, ...rows.map(barVal)) : 1;
        rows.forEach(r => {
            const tr = el('tr');
            if (r.destaque) tr.className = 'rep-alert';
            cols.forEach((c, i) => tr.appendChild(el('td', c.num ? 'num' : null, c.num && typeof r[i] === 'number' ? fmtNum(r[i]) : String(r[i]))));
            if (barCol != null) {
                const td = el('td', 'rep-barcol');
                const b = el('div', 'rep-bar');
                b.style.width = (barVal(r) * 100 / max) + '%';
                td.appendChild(b);
                tr.appendChild(td);
            }
            tbody.appendChild(tr);
        });
        if (total) {
            const tr = el('tr', 'rep-total');
            total.forEach((v, i) => tr.appendChild(el('td', cols[i] && cols[i].num ? 'num' : null, typeof v === 'number' ? fmtNum(v) : String(v))));
            if (barCol != null) tr.appendChild(el('td', 'rep-barcol'));
            tbody.appendChild(tr);
        }
        tb.appendChild(tbody);
        if (!rows.length) {
            const p = el('p', 'rep-empty', 'Nenhum chamado no período.');
            const w = el('div'); w.append(tb, p); return w;
        }
        return tb;
    }

    async function generateReport() {
        const st = document.getElementById('rep-status');
        const tipo = document.getElementById('rep-tipo').value;
        const alvo = document.getElementById('rep-alvo').value;
        const range = periodRange('rep');
        if (range.erro) { st.textContent = range.erro; return; }
        st.textContent = 'Gerando...';
        let rows;
        try { rows = await fetchPeriod(range, false); }
        catch (e) { st.textContent = 'Não foi possível carregar os dados. Verifique a conexão e tente de novo.'; return; }

        const doc = document.getElementById('report-doc');
        doc.innerHTML = '';
        const titulo = REPORT_TITLES[tipo];
        let filtro = '';
        let base = rows;
        if (tipo === 'atendente') { base = rows.filter(r => r[3] === alvo); filtro = 'Atendente: ' + alvo; }
        if (tipo === 'sistema') { base = rows.filter(r => r[1] === alvo); filtro = 'Sistema: ' + alvo; }
        const A = aggregate(base);
        const uteis = businessDays(range.de, range.ate);

        // Cabeçalho
        const head = el('header', 'rep-head');
        const logo = document.createElement('img');
        logo.src = 'documentos/logo-site.png';
        logo.alt = '';
        logo.className = 'rep-logo';
        const ht = el('div', 'rep-head-text');
        ht.append(el('h1', null, titulo), el('p', 'rep-sub', 'Período: ' + range.label + (filtro ? ' · ' + filtro : '')));
        head.append(logo, ht);
        doc.appendChild(head);
        const meta = el('p', 'rep-meta', `Gerado por ${getAttendant() || '—'} em ${new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })} · Gerador de Respostas`);
        doc.appendChild(meta);

        const section = (t, desc) => { const s = el('section', 'rep-section'); s.appendChild(el('h2', null, t)); if (desc) s.appendChild(el('p', 'rep-desc', desc)); doc.appendChild(s); return s; };
        const kpis = (items) => { const k = el('div', 'rep-kpis'); items.forEach(([v, l]) => { const c = el('div', 'rep-kpi'); c.append(el('strong', null, v), el('span', null, l)); k.appendChild(c); }); doc.appendChild(k); };
        const media = (A.total / uteis).toLocaleString('pt-BR', { maximumFractionDigits: 1 });

        const tabSistemas = (S) => reportTable([{ t: 'Sistema' }, { t: 'Chamados', num: true }, { t: '% do total', num: true }, { t: 'Editados à mão', num: true }],
            byTotal(S.sistemas).map(s => [s.nome, s.total, pct(s.total, S.total), s.editadas]), 1, ['Total', S.total, '100%', S.editadas]);
        const tabAtendentes = (S) => reportTable([{ t: 'Atendente' }, { t: 'Chamados', num: true }, { t: '% do total', num: true }, { t: 'Média por dia útil', num: true }],
            byTotal(S.atendentes).map(s => [s.nome, s.total, pct(s.total, S.total), (s.total / uteis).toLocaleString('pt-BR', { maximumFractionDigits: 1 })]), 1, ['Total', S.total, '100%', (S.total / uteis).toLocaleString('pt-BR', { maximumFractionDigits: 1 })]);
        const tabTipos = (S, comSistema) => reportTable(
            (comSistema ? [{ t: 'Sistema' }] : []).concat([{ t: 'Tipo de resposta' }, { t: 'Chamados', num: true }, { t: '% do total', num: true }]),
            byTotal(S.tipos).map(t => (comSistema ? [t.sistema] : []).concat([t.resposta, t.total, pct(t.total, S.total)])), comSistema ? 2 : 1);
        const grafDias = (S) => { const box = el('div', 'rep-chart'); dayChart(box, range, S.dias); return box; };

        if (tipo === 'geral') {
            kpis([[fmtNum(A.total), 'chamados'], [media, 'média por dia útil'], [fmtNum(A.atendentes.size), 'atendentes'], [pct(A.editadas, A.total), 'editados à mão']]);
            section('Chamados por sistema').appendChild(tabSistemas(A));
            section('Chamados por atendente').appendChild(tabAtendentes(A));
            section('Chamados por tipo de resposta').appendChild(tabTipos(A, true));
            section('Chamados por dia', 'Colunas mais claras = fins de semana.').appendChild(grafDias(A));
        } else if (tipo === 'atendente') {
            const equipe = aggregate(rows);
            const mediaEquipe = equipe.atendentes.size ? equipe.total / equipe.atendentes.size : 0;
            kpis([[fmtNum(A.total), 'chamados'], [media, 'média por dia útil'], [pct(A.total, equipe.total), 'do total da equipe'],
                [mediaEquipe.toLocaleString('pt-BR', { maximumFractionDigits: 1 }), 'média da equipe por atendente'], [pct(A.editadas, A.total), 'editados à mão']]);
            section('Chamados por sistema').appendChild(tabSistemas(A));
            section('Chamados por tipo de resposta').appendChild(tabTipos(A, true));
            section('Chamados por dia').appendChild(grafDias(A));
        } else if (tipo === 'sistema') {
            kpis([[fmtNum(A.total), 'chamados'], [media, 'média por dia útil'], [fmtNum(A.atendentes.size), 'atendentes'], [pct(A.editadas, A.total), 'editados à mão']]);
            section('Chamados por tipo de resposta').appendChild(tabTipos(A, false));
            section('Chamados por atendente').appendChild(tabAtendentes(A));
            section('Chamados por dia').appendChild(grafDias(A));
        } else if (tipo === 'equipe') {
            kpis([[fmtNum(A.total), 'chamados'], [fmtNum(A.atendentes.size), 'atendentes'], [media, 'média da equipe por dia útil']]);
            const sistemas = byTotal(A.sistemas).map(s => s.nome);
            const linhas = byTotal(A.atendentes).map(a => {
                const m = A.matriz.get(a.nome);
                return [a.nome].concat(sistemas.map(s => m.get(s) || 0)).concat([a.total, pct(a.total, A.total)]);
            });
            const totais = ['Total'].concat(sistemas.map(s => A.sistemas.get(s).total)).concat([A.total, '100%']);
            section('Chamados por atendente e sistema').appendChild(reportTable(
                [{ t: 'Atendente' }].concat(sistemas.map(s => ({ t: s, num: true }))).concat([{ t: 'Total', num: true }, { t: '%', num: true }]),
                linhas, null, totais));
        } else if (tipo === 'qualidade') {
            const tipos = byTotal(A.tipos).map(t => ({ ...t, taxa: t.total ? t.editadas / t.total : 0 }))
                .sort((a, b) => b.taxa - a.taxa || b.total - a.total);
            kpis([[fmtNum(A.total), 'chamados'], [fmtNum(A.editadas), 'editados à mão'], [pct(A.editadas, A.total), 'taxa geral de edição']]);
            const tab = reportTable([{ t: 'Sistema' }, { t: 'Tipo de resposta' }, { t: 'Chamados', num: true }, { t: 'Editados', num: true }, { t: '% editados', num: true }],
                tipos.map(t => { const r = [t.sistema, t.resposta, t.total, t.editadas, pct(t.editadas, t.total)]; r.bar = t.taxa; r.destaque = t.total >= 3 && t.taxa >= 0.3; return r; }), 4);
            section('Edição manual por tipo de resposta',
                'Mostra quantas vezes a equipe precisou alterar o texto à mão antes de copiar. Linhas destacadas (30% ou mais, com pelo menos 3 usos) indicam modelos que provavelmente precisam ser revistos. Registros feitos antes desta atualização não têm essa informação.').appendChild(tab);
        }
        doc.appendChild(el('p', 'rep-foot', 'Cada resposta copiada e registrada no Gerador de Respostas conta como 1 chamado. Média por dia útil considera os dias de segunda a sexta do período.'));

        reportFileName = `${titulo}${filtro ? ' - ' + filtro.split(': ')[1] : ''} - ${isoDate(range.de)} a ${isoDate(range.ate)}`;
        document.getElementById('report-view').classList.remove('hidden');
        document.getElementById('rep-pdf').disabled = false;
        st.textContent = `Relatório gerado (${fmtNum(A.total)} chamado(s)).`;
    }

    // Imprime só o relatório; no navegador, escolha "Salvar como PDF"
    function printReport() {
        const doc = document.getElementById('report-doc');
        if (!doc.childNodes.length) return;
        let root = document.getElementById('print-root');
        if (!root) { root = el('div'); root.id = 'print-root'; document.body.appendChild(root); }
        root.innerHTML = '';
        const copia = doc.cloneNode(true);
        copia.removeAttribute('id'); // a cópia não pode repetir o id do original
        root.appendChild(copia);
        const oldTitle = document.title;
        document.title = reportFileName || oldTitle;
        document.body.classList.add('printing-report');
        const done = () => {
            document.body.classList.remove('printing-report');
            document.title = oldTitle;
            root.innerHTML = '';
            window.removeEventListener('afterprint', done);
        };
        window.addEventListener('afterprint', done);
        window.print();
    }

    /* ===================== ATUALIZAÇÃO SEMANAL (toda segunda-feira) =====================
       Se a página foi aberta antes da última segunda-feira 00h, ela é recarregada para pegar a
       versão mais nova do site. Só recarrega após 1 hora sem atividade, para não atrapalhar quem está usando. */
    const RELOAD_IDLE_MS = 60 * 60 * 1000; // 1 hora sem mexer no site
    const PAGE_LOADED_AT = Date.now();
    let lastActivity = Date.now();
    ['keydown', 'mousedown', 'input', 'touchstart'].forEach(ev =>
        document.addEventListener(ev, () => { lastActivity = Date.now(); }, true));

    function lastMondayStart() {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // volta até a segunda-feira desta semana
        return d.getTime();
    }

    async function checkWeeklyReload() {
        if (PAGE_LOADED_AT >= lastMondayStart()) return;      // já foi aberta nesta semana
        if (Date.now() - lastActivity < RELOAD_IDLE_MS) return; // pessoa usou há menos de 1h: espera
        try { await flushNotesNow(); } catch (e) {}
        location.reload();
    }

    setInterval(checkWeeklyReload, 60000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) checkWeeklyReload(); });

    /* ===================== INICIALIZAÇÃO ===================== */
    document.addEventListener('DOMContentLoaded', () => {
        updateAttendantButton();
        captureStaticLists();
        loadCachedConfig();               // aplica na hora a última versão conhecida
        refreshConfig().catch(() => {});  // e busca a mais nova na planilha
        updateAdminUI();
        flushMetrics();
        setInterval(flushMetrics, 60000); // reenvia registros pendentes
    });
