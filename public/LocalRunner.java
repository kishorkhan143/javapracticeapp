import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;

import java.io.*;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.concurrent.TimeUnit;

/**
 * Java Practice Platform - Standalone Local Runner in pure Java.
 * Run with: java LocalRunner.java
 * Exposes http://localhost:8080/run to compile and execute student Java code locally.
 */
public class LocalRunner {
    private static final int PORT = 8080;

    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
        
        server.createContext("/health", exchange -> {
            addCors(exchange);
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(204, -1);
                return;
            }
            byte[] resp = "{\"status\":\"ok\",\"engine\":\"pure-java\"}".getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set("Content-Type", "application/json");
            exchange.sendResponseHeaders(200, resp.length);
            exchange.getResponseBody().write(resp);
            exchange.close();
        });

        server.createContext("/run", exchange -> {
            addCors(exchange);
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(204, -1);
                return;
            }

            if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(405, -1);
                return;
            }

            InputStreamReader isr = new InputStreamReader(exchange.getRequestBody(), StandardCharsets.UTF_8);
            BufferedReader br = new BufferedReader(isr);
            StringBuilder sb = new StringBuilder();
            String line;
            while ((line = br.readLine()) != null) {
                sb.append(line).append("\n");
            }

            String body = sb.toString();
            String code = extractJsonField(body, "code");
            String stdin = extractJsonField(body, "stdin");

            Path tmpDir = Files.createTempDirectory("javarun-");
            Path srcFile = tmpDir.resolve("Solution.java");
            Files.writeString(srcFile, code);

            String stdout = "";
            String stderr = "";

            try {
                // Compile
                Process javac = new ProcessBuilder("javac", srcFile.toString()).start();
                boolean compDone = javac.waitFor(8, TimeUnit.SECONDS);
                if (!compDone) {
                    javac.destroyForcibly();
                    stderr = "Compilation timed out";
                } else if (javac.exitValue() != 0) {
                    stderr = new String(javac.getErrorStream().readAllBytes(), StandardCharsets.UTF_8);
                } else {
                    // Run
                    Process javaProc = new ProcessBuilder("java", "-cp", tmpDir.toString(), "Solution").start();
                    if (!stdin.isEmpty()) {
                        javaProc.getOutputStream().write(stdin.getBytes(StandardCharsets.UTF_8));
                        javaProc.getOutputStream().flush();
                        javaProc.getOutputStream().close();
                    }
                    boolean runDone = javaProc.waitFor(5, TimeUnit.SECONDS);
                    if (!runDone) {
                        javaProc.destroyForcibly();
                        stderr = "Execution timed out (5s limit)";
                    } else {
                        stdout = new String(javaProc.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
                        stderr = new String(javaProc.getErrorStream().readAllBytes(), StandardCharsets.UTF_8);
                    }
                }
            } catch (Exception ex) {
                stderr = ex.getMessage();
            } finally {
                // cleanup
                try {
                    Files.walk(tmpDir)
                        .sorted((a, b) -> b.compareTo(a))
                        .forEach(p -> { try { Files.deleteIfExists(p); } catch (Exception e) {} });
                } catch (Exception ignored) {}
            }

            String jsonResp = "{\"stdout\":" + escapeJson(stdout) + ",\"stderr\":" + escapeJson(stderr) + "}";
            byte[] respBytes = jsonResp.getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set("Content-Type", "application/json");
            exchange.sendResponseHeaders(200, respBytes.length);
            exchange.getResponseBody().write(respBytes);
            exchange.close();
        });

        server.setExecutor(null);
        server.start();
        System.out.println("[LocalRunner] Server started at http://localhost:" + PORT);
    }

    private static void addCors(HttpExchange exchange) {
        exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        exchange.getResponseHeaders().set("Access-Control-Allow-Headers", "Content-Type");
    }

    private static String escapeJson(String s) {
        if (s == null) return "\"\"";
        return "\"" + s.replace("\\", "\\\\")
                       .replace("\"", "\\\"")
                       .replace("\n", "\\n")
                       .replace("\r", "\\r")
                       .replace("\t", "\\t") + "\"";
    }

    private static String extractJsonField(String json, String field) {
        int idx = json.indexOf("\"" + field + "\"");
        if (idx == -1) return "";
        int colon = json.indexOf(":", idx);
        if (colon == -1) return "";
        int valStart = json.indexOf("\"", colon);
        if (valStart == -1) return "";
        StringBuilder sb = new StringBuilder();
        boolean escape = false;
        for (int i = valStart + 1; i < json.length(); i++) {
            char c = json.charAt(i);
            if (escape) {
                if (c == 'n') sb.append('\n');
                else if (c == 'r') sb.append('\r');
                else if (c == 't') sb.append('\t');
                else sb.append(c);
                escape = false;
            } else if (c == '\\') {
                escape = true;
            } else if (c == '"') {
                break;
            } else {
                sb.append(c);
            }
        }
        return sb.toString();
    }
}
