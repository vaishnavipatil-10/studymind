package com.vaishnavi.studymind.service;

import dev.langchain4j.data.message.AiMessage;
import dev.langchain4j.data.segment.TextSegment;
import dev.langchain4j.model.chat.ChatLanguageModel;
import dev.langchain4j.model.input.Prompt;
import dev.langchain4j.model.input.PromptTemplate;
import dev.langchain4j.model.ollama.OllamaChatModel;
import dev.langchain4j.store.embedding.EmbeddingStore;
import dev.langchain4j.store.embedding.EmbeddingSearchRequest;
import dev.langchain4j.store.embedding.EmbeddingSearchResult;
import dev.langchain4j.model.embedding.EmbeddingModel;
import dev.langchain4j.data.embedding.Embedding;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ChatService {

    @Autowired
    private EmbeddingModel embeddingModel;

    @Autowired
    private EmbeddingStore<TextSegment> embeddingStore;

    @Autowired
    private OllamaChatModel chatModel;

    public String chat(String question) {
        // 1. Convert question to embedding
        Embedding questionEmbedding = embeddingModel.embed(question).content();

        // 2. Search for relevant chunks in ChromaDB
        EmbeddingSearchRequest searchRequest = EmbeddingSearchRequest.builder()
                .queryEmbedding(questionEmbedding)
                .maxResults(5)
                .build();

        EmbeddingSearchResult<TextSegment> searchResult = embeddingStore.search(searchRequest);

        // 3. Extract relevant text chunks
        String relevantContext = searchResult.matches().stream()
                .map(match -> match.embedded().text())
                .collect(Collectors.joining("\n\n"));

        // 4. If no context found
        if (relevantContext.isEmpty()) {
            return "I couldn't find relevant information in your uploaded documents. " +
                    "Please upload your study materials first.";
        }

        // 5. Build prompt with context
        String promptText = """
                You are a helpful study assistant. Answer the question based ONLY on the 
                provided context from the user's study materials. If the answer is not in 
                the context, say so clearly.
                
                Context from study materials:
                {{context}}
                
                Question: {{question}}
                
                Answer:
                """;

        PromptTemplate template = PromptTemplate.from(promptText);
        Prompt prompt = template.apply(Map.of(
                "context", relevantContext,
                "question", question
        ));

        // 6. Get answer from Ollama
        String answer = chatModel.generate(prompt.text());

        return answer;
    }
}