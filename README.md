# Lista de Tarefas com React + Back4App

Lista de tarefas feita com React (Vite) que guarda os dados no Back4App.
É possível adicionar tarefas e excluí-las. As tarefas são carregadas do
Back4App ao abrir a página, então continuam na lista depois de recarregar (F5).

## Como rodar

1. Instale as dependências:
   ```
   npm install
   ```
2. Copie o arquivo `.env.example` para `.env` e preencha com as chaves do seu app no Back4App:
   ```
   VITE_APP_ID=sua_application_id
   VITE_REST_KEY=sua_rest_api_key
   ```
3. No Back4App, crie a classe `Tarefa` com o campo `titulo` (String).
4. Inicie o projeto:
   ```
   npm run dev
   ```

## Site publicado

https://trabalho-prog-web-ten.vercel.app/