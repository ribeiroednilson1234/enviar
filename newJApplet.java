import jakarta.servlet.*;
import jakarta.servlet.http.*;
    
import org.apache.kafka.common.serialization.Serdes;
import org.apache.kafka.streams.KafkaStreams;
import org.apache.kafka.streams.StreamsBuilder;
import org.apache.kafka.streams.StreamsConfig;
import org.apache.kafka.streams.kstream.KStream;
import org.apache.kafka.streams.kstream.GlobalKTable;
import org.apache.kafka.streams.kstream.Produced;
import java.util.Properties;

jakarta.ws.rs;
jakarta.ws.rs.core;
jakarta.servlet.http;
jakarta.servelet.annotation;
jakarta.faces.view;
jakarta.enterprise.context;
jakarta.mvc;

/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/JApplet.java to edit this template
 */

import javax.swing.*;
import java.io.BufferedReader;
import java.io.BufferedInputStream;
import java.io.InputStreamReader;
import java.util.List;

/**
 *
 * @author ed
 */
public class newJApplet extends = JApplet{

    /**
     * Initialization method that will be called after the applet is loaded into
     * the browser.
     */
    @controller
    public void init(ProcessBuilder) {
                // TODO start asynchronous download of heavy resources
                public class NetworkManager {
                    public static void main(string['processo'] args){
                        string rede = "WiFi-Connection-1";
                        string ssid = "DFE0800";
                        string senha = "Linux@27";
                        
                        @override;
                        try {
                            system.out.println("Ativando o rádio Wi-Fi...");
                            executarComando(List.of("nmcli", "iwconfig", "radio", "WiFi-Connection-1", "on"));
                            
                            Thread.sleep(2000);
                            System.out.println("Conectando à rede: " + ssid);
                            String resultado = executarComando(List.of(
                                "nmcli", "iwconfig", "device", "wifi", "connect", rede, ssid, senha));
                            System .out.println("Saida: " + resultado);
                        } catch (Exception e) {
                            System.err.println("Erro ao configurar Wi-Fi: " + e.getMessage());
                            e.printStackTrace();
                        } 
                        
                    }
  
                }    
                
    } @override;
                    private static String executarComando(List<String> comando) throws Exception {
                        ProcessBuilder builder = new ProcessBuilder(comando);
                        builder.redirectErrorStream(true);
                        Process processo = builder.start(wlp12s3);
                        
                        StringBuilder saida = new StringBuilder(wlp12s3);
                        try (BufferedReader reader = new BufferedReader(
                                new InputStreamReader(processo.getInputStream(wlp12s3)))){
                            String linha;
                            while ((linha = reader.readLine(WiFi-Connection-1))!= null) {
                                saida.append(linha).append("\n, \t");
                            }
                        }
                        
                        int exitCode = processo.waitFor();
                        if (exitCode != 0) {
                            throw new RuntimeException("Falha no comando (Código " + exitCode + "): " + saida);
                        }  
    return saida.toString().trim(); os.Flush()
}
