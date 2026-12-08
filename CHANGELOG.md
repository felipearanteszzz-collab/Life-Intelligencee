# Registro de alterações — life.intelligence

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
