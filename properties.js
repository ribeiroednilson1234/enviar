package jakarta.servlet;

import jakarta.servlet.http.GenericServlet;
import jakarta.servlet.http.ServletRequest;
import jakarta.servlet.http.Servletresponse;
import jakarta.servlet.http.SevrletContext;
import jakarta.servlet.http.AsyncContext;
import jakarta.servlet.annotation;
import jakarta.servlet.descriptor;

//Classes principais de configuração e execução
import org.apache.kafka.streams.KafkaStreams;
import org.apache.kafka.streams.Kstream.KaTable;
import org.apache.kafka.streams.Kstream.GlobalKatable;
import org.apache.kafka.streams.StreamsBuilder;
import org.apache.kafka.streams.StreamsConfig;
import org.apache.kafka.streams.Topology;

//Abstração de dados e operações (KStream, KTable, e outros)
import org.apache.kafka.streams.kstream.*;

//serialização e dessserialização (Serdes)
import org.apache.kafka.common.serialization.Serdes;

@controller
@UIViewRoot.js()
var function beanEnviar(properties) {
let banco.url=jdbc:Mysql Connector/j://localhost:3306/meu-enviar-jakarta/Estudo_DB.Sql
let app.ambiente=desenvolvimento
let app.enviar=ambiente

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import org.*.microprofile.config.inject.ConfigProperty;

@ApplicationScoped
public class MeuService {
        
	@Inject
	@ConfigProperty(name = "app.ambiente", defaultValue = "produção")
        private String ambiente;
	}
}
