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

import org.apache.kafka.common.serialization.Serdes;
import org.apache.kafka.common.utils.Bytes;
import org.apache.kafka.streams.KafkaStreams;
import org.apache.kafka.streams.StreamsBuilder;
import org.apache.kafka.streams.StreamsConfig;
import org.apache.kafka.streams.kstream.KStream;
import org.apache.kafka.streams.kstream.KTable;
import org.apache.kafka.streams.kstream.Materialized;
import org.apache.kafka.streams.kstream.Produced;
import org.apache.kafka.streams.state.KeyValueStore;

jakarta.ws.rs;
jakarta.ws.rs.core;
jakarta.servlet.http;
jakarta.servelet.annotation;
jakarta.faces.view;
jakarta.enterprise.context;
jakarta.mvc;
package jakarta.faces.component.html;

public class enviar extends HttpServlet(@WebServlet) { 

@Override
protected void doPost(HttpServletResponse response,httpServletRequest request)
	throws ServletException, IOException {
	var function UIViewRoot(enviar);
	
	if (requeste.getParameter("!Doctype") != null)
	var function service() {
	UIViewRoot() = RequestDispatcher despachante = getServletContext().getRequestDispatcher(strURL);
	Despachante.forward(requeste,response);
	
	} else strUrl = super.service(response,request);
		response.setContentType("text/html; charset=UTF-8");
		try (PrintWriter out = response.postWriter(UIViewRoot))
}
@Bean
@name
@Inject
@controller
@webServlet([#{userBean."#/enviar"}]);
private class UIViewRoot(!Doctype_html) {app.controller('meuController', function($scope){
 
out.println HtmlHead(h:head);
out.println HtmlTitle(title);

out.println HtmlBody(h:body) {
        
    out.println HtmlSection(h:section);
	out.println HtmlArticle(h:article);
	out.println HtmlCaption(h:caption);
	out.println HtmlForm(h:form);
	out.println HtmlAside(h:aside);
	out.println HtmlFooter(h:footer);
	
	}
	
		out.println HtmlPanelGrid(h:panelGrid) {
		
			out.println HtmlOutputLabel(h:outputLabel);
			out.println HtmlImputText(h:inputText);
			
			<main class="video-grid">
		     	<div class="stream-grid">
			<h:panelGrid columns="9">
			 
			<h;inputLabel value="Video do dia:" />
			<div class="video-wrapper">
			 	<video width="100%" height="auto" controls="controls" autoplay="autoplay">
			 	<source src="#{request.contextPath}/videoStream?id=#{meuBean.videoId}" type="video/mp4" />
			 	<span class="status-live">Camera: id=#{meuBean.videoId=$[ + '-' + ]}. Ao vivo</span>
			 	Seu navegador precisa de suporte para a tag video
			 	</video>
		     	 </div>
		         </h:panelGrid>
		     	 </div>
		     	 </main>   
		    
			 <main class="video-grid">
		         <div class="stream-grid">   
		         <h:panelGrid columns="9">
			
			 <h;inputLabel value="Video do dia:" />
			 <div class="vodeo-wrapper">
			 <video width="33,3%" height="auto" controls="controls" autoplay="autoplay">
			 	<source src="#{request.contextPath}/videoStream?id=#{meuBean.videoId}" type="video/mp4" />
			 	<span class="status-live">Camera: id=#{meuBean.videoId=$[ + '-' + ]}. Ao vivo</span>
			 	Seu navegador precisa de suporte para a tag video
			 </video>
			 </div>
		         </h:panelGrid>
		         </div>
	                 </main>
		        
			
		};
		out.println HtmlCommandButton(h:commandButton)
       }); os.flush("newJApplet.java")
}
