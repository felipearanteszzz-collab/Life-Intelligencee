# Como ativar o plano Pro de um cliente (manual)

1. Cliente paga pelo link (Kiwify, Hotmart, Stripe etc.) usando o MESMO e-mail do cadastro no app.
2. Firebase Console > Authentication > Users: procure o e-mail e copie o "User UID".
3. Firestore Database > Data > coleção `assinaturas` > Adicionar documento:
   - ID do documento: o UID copiado
   - campo `tipo` (string): mensal, trimestral, anual ou vitalicio
   - campo `ate` (int64): data de fim em milissegundos (converta a data em https://currentmillis.com)
4. O app libera o Pro na hora (a página lê esse documento em tempo real).
5. Para encerrar: apague o documento ou ponha `ate` com uma data passada.

Por que assim: o usuário não consegue gravar em `assinaturas` (as regras do Firestore bloqueiam). Só o Console (ou um servidor) escreve. Assim ninguém se dá Pro sozinho.
Teste grátis: 7 dias a partir da criação da conta, calculado pela data do cadastro no Firebase Auth (o usuário não consegue alterar).
