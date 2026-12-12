# Registro de alterações — life.intelligence

## 2026-12-12 — v6.8 (Jurídico e acessibilidade)
- Novos textos: Termos de Uso, Política de Privacidade (LGPD), Política de Reembolso e Política de Cookies; links nas telas de login e em Config.
- Aviso informativo de armazenamento (o app não usa cookies de análise nem de publicidade).
- Acessibilidade: navegação por teclado em itens clicáveis, foco visível, Esc fecha janelas, foco preso nas janelas, rótulos para leitores de tela, link "pular para o conteúdo", respeita movimento reduzido.
- Dados do responsável legal: editar o bloco LEGAL no topo de legal.js.
- Para reverter: remover a linha legal.js do index.html.

## 2026-12-09 — v6.7 (Notificações)
- Central de avisos (sino): reunião 30 min antes e na hora, eventos da Agenda, lembretes do dia, plano/teste Pro expirando.
- Notificação do aparelho quando o app está aberto (permissão opcional). Push com celular bloqueado: próxima etapa.
- Para reverter: remover a linha notify.js do index.html.

## 2026-12-09 — v6.6 (Idiomas)
- Novo seletor de idioma 🌐 (canto inferior esquerdo): Português, English, Español, Français, Italiano. Detecta o idioma do aparelho e lembra a escolha.
- Arquivo novo i18n.js traduz a interface em tempo real, sem mexer na lógica do app. Termos/Privacidade completos só em português e inglês (es/fr/it mostram inglês).
- agenda.js: rótulo "Início" do horário virou "Começo" (para não conflitar com a aba Início).
- Para desfazer: remover a linha <script src="i18n.js"> do index.html (ou restaurar o commit v6.5).

## 2026-12-09 — v6.5 (Agenda)
- Nova aba Agenda: Semana (grade de horas estilo Google Agenda), Hoje (blocos do dia, marcar feito, Modo Foco) e Quadro (A fazer / Fazendo / Feito, estilo Notion).
- Blocos com categorias, repetição semanal, "só este dia", modelos prontos (dia de escola, estudo, treino) e gráfico de equilíbrio do tempo.
- Arquivos: novo agenda.js; index.html ganhou aba, página e 4 linhas de ligação.
- Para desfazer: restaurar index.html do commit anterior (v6.4) e apagar agenda.js.

## 2026-12-08 — v6.4 (Fale conosco e pendências)
- Config: formulário Fale conosco (dúvida, sugestão, exclusão de conta/dados) grava em mensagens/ no Firestore; leitura só pelo Console.
- Regras do Firestore: nova coleção mensagens (só criar, com o próprio uid, texto até 1000 caracteres).
- Privacidade: pedido de exclusão agora aponta para o Fale conosco.
- Novo PENDENCIAS.md com o plano de lançamento (gateway, domínio, jurídico, produto, lojas).
- Para desfazer: restaurar o index.html do commit v6.3.

## 2026-12-08 — v6.3 (planos e termos)
- Planos: Essencial (grátis, com limites) e Pro (mensal R$19,90, trimestral R$49,90, anual R$159,90) + 7 dias de teste do Pro.
- Recursos Pro: Dívidas, Treino, Reuniões, Bancos, resumo/conquistas/revisão da Evolução, hábitos/notas/diário/despesas ilimitados.
- Limites no Essencial: 3 hábitos, 10 notas, 10 diários, 10 despesas.
- Nova aba Planos, selo PRO nas abas bloqueadas, Termos de Uso e Política de Privacidade (aceite no cadastro).
- Firestore: coleção assinaturas/{uid} (leitura só do dono, escrita só pelo Console). Regra publicada.
- Para desfazer: restaurar o index.html do commit v6.2 (Commits > Browse files). Regras antigas: Firebase > Regras > histórico.
- Para ativar um cliente: ver ATIVACAO.md. Links de pagamento: constante PAGAMENTO no começo do script (vazios = botão "Em breve").

## 2026-12-08 — v6.2
- Evolução: resumo de 7 dias, conquistas, lembretes automáticos. Ícones PWA, sw.js v2, manifest relativo. Renda no gráfico do Início.

## 2026-12-08 — v6.1
- Tema preto e branco com detalhe laranja (Geist). Aba Evolução. Correção da pergunta de renda repetida.
