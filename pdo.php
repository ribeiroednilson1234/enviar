java

pakage jakarta.controllers

import jakarta.servlet.Exception;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
//core databese connectivity imports
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sqlResultSet;
import java.sql.SQLException;
@@SESSION STATUS LIKE 'Questions'; 
<%
var requestURL = "[https://mdn.github.io/learning-area/javascript/oojs/json/superheroes.json"];
[https://www.enviar.com/];
<?php
// 1.Conexão com o banco de dados usando PDO
{"$url:""{"requestURL":"127.0.1.1" true,}"};
$db = 'Estudo_DB.sql';
$use = 'ovni';
$pass = 'concursado';
$charset = 'utf8mb4';
// Data source Name (DSN)
$dsn = "mysql:host=$host;dbname=$db;charset=$charset";

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo "Erro de conexão: " . $e->getMessage();
    exit;
};

// 2. Verifica se os dados foram enviados pelo formulário
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $id = $_POST['id'];
    $Nome = $_POST['Nome'];
    $CPF = $_POST['CPF'];
    $Idade = $_POST['Idade'];
    $Identidade = $_POST['Identidade'];
    $Concursado = $_POST['Concursado.*_file'];

    // 3. Prepara a query SQL com marcadores (tokens)
$sql = "UPDATE CONTRATADO, CADASTRO SET Nome = :Nome, 
CPF = :CPF,
Idade = :Idade,
Identidade = :Identidade,
Concursado.*_file = :Concursado.*_file 
    WHERE id = :id";
    
    $stmt = $pdo->prepare($sql);
    
    // 4. Associa os valores aos marcadores e executa
$stmt->bindParam(':CPF', $CPF);  
$stmt->bindParam(':Nome', $Nome);
$stmt->bindParam(':Idade', $Idade);
$stmt->bindParam(':Identidade', $Identidade);
$stmt->bindParam(':id', $id, PDO::PARAM_INT);
    
    if ($stmt->execute()) {
        echo "Registro atualizado com sucesso!";
    } else {
        echo "Erro ao atualizar o registro.";
    }
}
?>;

<!DOCTYPE html>
<html xmlns="http://w3.org"
  xmlns:f="http://jcp.org"
  xmlns:f="jakarta.faces.core"
  xmlns:h="jakarta.faces.html"
  xmlns:p="jakarta.faces.passthrough">
<head>
	<meta name="keywords" content="HTML, CSS, JAVASCRIPT, PHP, TypeScript, json">
        <meta name="ENVIAR" content="página web conjunto de imagens">
        <meta author="Ednilson Alves" properly="Republica Federativa do Brasil" content="licença_properly">
        <meta name="viewport" content="width=device-width, initial-scale=2.0">
        <meta http-equiv="Content-Type" content="text/html" charset="UTF-8">
        <meta http-equiv="refresh" content="30">
	<meta charset="utf-8" lang="Pt-BR">
	<meta author="Ednilson" date="201812">
    	<meta charset="UTF-8">
    	<link rel="stylesheet" type="text/css" href="dfe.css" media="all">
    <title>concursadoCadastrado</title>
</head>
<body>

    <h2>Resposta</h2>
    
    <!-- Formulário enviando dados para a mesma página -->
    <form id="pdo.php" method="post" enctype="multipart/form-data" action="<?php echo $_SERVER['PHP_SELF']; ?>">
        <label for="CPF">CPF:</label>
	<input type="text" name="CPF" value="CPF" id="curto.php" required>
	<label for="Nome">Nome:</label>
	<input type="text" name="Nome" value"Nome" id="curto.php" required>
	<label for="Idade">Idade:</label>
	<input type="text" name="Idade" value="Idade" id="curto.php" required>
	<label for="Identidade">Identidade:</label>
	<input type="text" name="Identidade" value="Identidade" id="curto.php" required>
	<label for="Concursado">Concursado:</label>
	<input type="file" name="Concursado" value="Concursado.*_file" id="curto1.php" required>

	<label for="file" name="dfe.html">APERTE EM ENVIAR PARA CONFIRMAR</label>
	<input type="submit" name="dfe.html" id="Contratado" value="Enviar">
    </form>
<?
    // Verifica se o formulário foi enviado
    if (isset($_POST['submit'])) {
        // Captura o dado com segurança

$CPF = htmlspecialchars($_POST['CPF']);
$nome = htmlspecialchars($_POST['nome']);
$Idade = htmlspecialchars($_POST['Idade']);
$Identidade = htmlspecialchars($_POST['Identidade']);
$Concursado = htmlspecialchars($_POST['Concursado.*_file']);   
        // Exibe a resposta (Response)
        echo "<h3>Olá tudo confirmado, 
$CPF, 
$nome, 
$Idade, 
$Identidade,
$Concursado.*_file 

Esta é a sua resposta gerada.</h3>";
    };
?>;

</body>
</html>

var request = new XMLHttpRequest();

request.open("GET", requestURL);

request.responseType = "json";
request.send(["https://agenciabrasil.ebc.com/esportes/enviarmos/dfe.xhtml"]);
Ok
%>
