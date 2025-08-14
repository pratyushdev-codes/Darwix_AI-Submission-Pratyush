# Code Analysis Chat Application

A modern web application that allows users to paste code in an editor and get AI-powered analysis and feedback through an empathetic code review system.

## Features

- **Code Editor**: Monaco-based code editor with syntax highlighting
- **Submit Button**: Click "Analyze Code" to get comprehensive feedback on your code
- **AI Code Analysis**: Empathetic code review and analysis powered by Google's Gemini AI
- **Real-time Chat**: Interactive chat interface for asking specific questions about your code
- **Markdown Responses**: Rich formatted responses with code examples and explanations
- **Copy/Download**: Easy code sharing and downloading functionality

## Architecture

### Frontend (React)
- **Code Editor**: Monaco Editor for code input
- **Chat Interface**: Real-time messaging with AI responses
- **Context Management**: React Context for code state management
- **Modern UI**: Tailwind CSS with glass morphism effects

### Backend (FastAPI + Python)
- **Empathetic Code Reviewer**: AI-powered code analysis using Gemini
- **RAG System**: Retrieval-Augmented Generation for relevant coding knowledge
- **RESTful API**: FastAPI endpoints for code analysis
- **CORS Support**: Cross-origin requests enabled for frontend integration

## Setup Instructions

### Backend Setup

1. **Navigate to Backend directory**:
   ```bash
   cd Backend
   ```

2. **Create virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**:
   Create a `.env` file in the Backend directory:
   ```
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```
   
   Get your API key from: https://makersuite.google.com/app/apikey

5. **Start the backend server**:
   ```bash
   python app.py
   ```
   
   The server will run on `http://localhost:8000`

### Frontend Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   
   The application will run on `http://localhost:5173`

## API Endpoints

### Health Check
- **GET** `/health` - Check if the server is running

### Code Analysis
- **POST** `/analyze` - Analyze code based on user query
  ```json
  {
    "code_snippet": "your code here",
    "query": "your question about the code"
  }
  ```

### Code Review
- **POST** `/review` - Generate empathetic code review
  ```json
  {
    "code_snippet": "your code here",
    "review_comments": ["comment 1", "comment 2"]
  }
  ```

## How to Use

1. **Start both servers** (backend and frontend)
2. **Open the application** in your browser
3. **Paste your code** in the code editor on the right
4. **Click "Analyze Code"** button to get a comprehensive analysis, or **ask specific questions** about your code in the chat interface on the left
5. **Get AI-powered analysis** with empathetic feedback and suggestions

## Example Usage

1. Paste this code in the editor:
   ```python
   def get_active_users(users):
       results = []
       for u in users:
           if u.is_active == True and u.profile_complete == True:
               results.append(u)
       return results
   ```

2. **Option 1**: Click the "Analyze Code" button to get comprehensive feedback
3. **Option 2**: Ask specific questions in the chat like "How can I improve this function?" or "What are the performance issues?"

4. Get empathetic feedback with:
   - Positive rephrasing of issues
   - Educational explanations
   - Code examples for improvements
   - Additional resources

## Testing

Run the backend tests:
```bash
cd Backend
python test_api.py
```

## Technologies Used

### Frontend
- React 18
- Monaco Editor
- Tailwind CSS
- Lucide React Icons
- React Router

### Backend
- FastAPI
- Google Generative AI (Gemini)
- FAISS (Vector Search)
- Pydantic
- Python-dotenv

## Project Structure

```
├── Backend/
│   ├── app.py              # FastAPI application
│   ├── main.py             # Empathetic code reviewer logic
│   ├── requirements.txt    # Python dependencies
│   └── test_api.py         # API tests
├── src/
│   ├── components/
│   │   ├── CodeChat.jsx    # Chat interface
│   │   ├── CodeEditor.jsx  # Code editor component
│   │   └── EditorToolbar.jsx # Editor controls
│   ├── hooks/
│   │   └── CodeContext.jsx # Code state management
│   └── pages/
│       └── TalktoCode.jsx  # Main application page
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of the Odoo Hackathon Submission by Pratyush Birole.
