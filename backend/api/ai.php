<?php
/**
 * DeepSeek AI Integration
 * Handles AI requests for manual generation and recipe suggestions
 */

require_once __DIR__ . '/../core/bootstrap.php';

class DeepSeekAI {
    private $apiKey;
    private $apiUrl;
    
    public function __construct() {
        $this->apiKey = $_ENV['DEEPSEEK_API_KEY'] ?? '';
        $this->apiUrl = $_ENV['DEEPSEEK_API_URL'] ?? 'https://api.deepseek.com/v1';
        
        if (empty($this->apiKey)) {
            throw new Exception('DeepSeek API key not configured');
        }
    }
    
    /**
     * Generate operation manual content
     */
    public function generateManual($prompt, $language = 'en', $type = 'manual') {
        $systemPrompt = $this->getSystemPrompt($type, $language);
        
        $messages = [
            [
                'role' => 'system',
                'content' => $systemPrompt
            ],
            [
                'role' => 'user', 
                'content' => $prompt
            ]
        ];
        
        return $this->makeRequest($messages);
    }
    
    /**
     * Generate recipe suggestions
     */
    public function generateRecipe($ingredients, $cuisine = '', $language = 'en') {
        $systemPrompt = $this->getSystemPrompt('recipe', $language);
        
        $prompt = "Create a recipe using these ingredients: " . implode(', ', $ingredients);
        if ($cuisine) {
            $prompt .= ". Cuisine style: $cuisine";
        }
        
        $messages = [
            [
                'role' => 'system',
                'content' => $systemPrompt
            ],
            [
                'role' => 'user',
                'content' => $prompt
            ]
        ];
        
        return $this->makeRequest($messages);
    }
    
    /**
     * Improve existing content
     */
    public function improveContent($content, $language = 'en', $focus = 'clarity') {
        $systemPrompt = "You are an expert technical writer specializing in restaurant operations. ";
        $systemPrompt .= "Improve the following content focusing on $focus. ";
        $systemPrompt .= $language === 'ar' ? 'Respond in Arabic.' : 'Respond in English.';
        
        $messages = [
            [
                'role' => 'system',
                'content' => $systemPrompt
            ],
            [
                'role' => 'user',
                'content' => $content
            ]
        ];
        
        return $this->makeRequest($messages);
    }
    
    /**
     * General AI assistance
     */
    public function askQuestion($question, $context = '', $language = 'en') {
        $systemPrompt = "You are an AI assistant for Oprato, a restaurant operations management platform. ";
        $systemPrompt .= "Help users with questions about restaurant operations, recipes, and procedures. ";
        $systemPrompt .= $language === 'ar' ? 'Respond in Arabic.' : 'Respond in English.';
        
        if ($context) {
            $systemPrompt .= "\n\nContext: " . $context;
        }
        
        $messages = [
            [
                'role' => 'system',
                'content' => $systemPrompt
            ],
            [
                'role' => 'user',
                'content' => $question
            ]
        ];
        
        return $this->makeRequest($messages);
    }
    
    private function getSystemPrompt($type, $language) {
        $prompts = [
            'manual' => [
                'en' => "You are an expert in restaurant operations and procedure documentation. Create detailed, step-by-step operation manuals for restaurants. Include safety protocols, quality standards, and best practices. Format the response as structured content with clear headings, bullet points, and numbered steps. Be specific and actionable.",
                'ar' => "أنت خبير في عمليات المطاعم وتوثيق الإجراءات. أنشئ أدلة عمليات مفصلة وخطوة بخطوة للمطاعم. قم بتضمين بروتوكولات السلامة ومعايير الجودة وأفضل الممارسات. قم بتنسيق الاستجابة كمحتوى منظم مع عناوين واضحة ونقاط نقطية وخطوات مرقمة. كن محددًا وقابلاً للتطبيق."
            ],
            'recipe' => [
                'en' => "You are a professional chef and recipe developer. Create detailed recipes with exact measurements, cooking times, temperatures, and step-by-step instructions. Include nutritional information when possible. Format ingredients clearly and provide helpful cooking tips. Ensure recipes are practical for restaurant kitchens.",
                'ar' => "أنت طاهٍ محترف ومطور وصفات. أنشئ وصفات مفصلة بمقاييس دقيقة وأوقات طبخ ودرجات حرارة وتعليمات خطوة بخطوة. قم بتضمين المعلومات الغذائية عند الإمكان. قم بتنسيق المكونات بوضوح وقدم نصائح طبخ مفيدة. تأكد من أن الوصفات عملية لمطابخ المطاعم."
            ]
        ];
        
        return $prompts[$type][$language] ?? $prompts[$type]['en'];
    }
    
    private function makeRequest($messages) {
        $data = [
            'model' => 'deepseek-chat',
            'messages' => $messages,
            'max_tokens' => 2000,
            'temperature' => 0.7,
            'stream' => false
        ];
        
        $ch = curl_init();
        curl_setopt_array($ch, [
            CURLOPT_URL => $this->apiUrl . '/chat/completions',
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => json_encode($data),
            CURLOPT_HTTPHEADER => [
                'Content-Type: application/json',
                'Authorization: Bearer ' . $this->apiKey
            ],
            CURLOPT_TIMEOUT => 30,
            CURLOPT_SSL_VERIFYPEER => false
        ]);
        
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        
        if (curl_error($ch)) {
            curl_close($ch);
            throw new Exception('API request failed: ' . curl_error($ch));
        }
        
        curl_close($ch);
        
        if ($httpCode !== 200) {
            throw new Exception('API returned error: ' . $httpCode);
        }
        
        $result = json_decode($response, true);
        
        if (!$result || !isset($result['choices'][0]['message']['content'])) {
            throw new Exception('Invalid API response');
        }
        
        return $result['choices'][0]['message']['content'];
    }
}

// API Endpoints
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $user = requireAuth();
    $body = getRequestBody();
    
    if (!$body) {
        errorResponse('Request body required');
    }
    
    try {
        $ai = new DeepSeekAI();
        $response = '';
        
        switch ($_GET['action'] ?? '') {
            case 'generate-manual':
                if (empty($body['prompt'])) {
                    errorResponse('Prompt is required');
                }
                $response = $ai->generateManual(
                    $body['prompt'],
                    $body['language'] ?? 'en',
                    $body['type'] ?? 'manual'
                );
                break;
                
            case 'generate-recipe':
                if (empty($body['ingredients'])) {
                    errorResponse('Ingredients are required');
                }
                $response = $ai->generateRecipe(
                    $body['ingredients'],
                    $body['cuisine'] ?? '',
                    $body['language'] ?? 'en'
                );
                break;
                
            case 'improve-content':
                if (empty($body['content'])) {
                    errorResponse('Content is required');
                }
                $response = $ai->improveContent(
                    $body['content'],
                    $body['language'] ?? 'en',
                    $body['focus'] ?? 'clarity'
                );
                break;
                
            case 'ask-question':
                if (empty($body['question'])) {
                    errorResponse('Question is required');
                }
                $response = $ai->askQuestion(
                    $body['question'],
                    $body['context'] ?? '',
                    $body['language'] ?? 'en'
                );
                break;
                
            default:
                errorResponse('Invalid action');
        }
        
        // Log the AI interaction
        $stmt = $pdo->prepare("
            INSERT INTO ai_chat_logs (user_id, conversation_id, message, response, type, metadata) 
            VALUES (?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([
            $user['user_id'],
            $body['conversation_id'] ?? null,
            json_encode($body),
            $response,
            $_GET['action'] ?? 'general_help',
            json_encode(['language' => $body['language'] ?? 'en'])
        ]);
        
        successResponse(['response' => $response]);
        
    } catch (Exception $e) {
        errorResponse('AI service error: ' . $e->getMessage(), 500);
    }
}

errorResponse('Method not allowed', 405);
?>
