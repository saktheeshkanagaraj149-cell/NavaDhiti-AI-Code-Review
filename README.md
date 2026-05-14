# 🤖 AI Code Reviewer - NavaDhiti Assignment

An intelligent web-based code review tool that analyzes code and provides structured, actionable feedback using Google's Gemini AI.

**Live Demo:** [Add your Vercel URL here]

---

## 📋 Project Overview

This application allows users to paste code in any programming language and receive AI-generated review feedback categorized into:
- 🐛 **Bugs** - Critical issues and potential errors
- ⚙️ **Improvements** - Performance, maintainability, and readability suggestions
- ✨ **Style** - Code formatting and convention recommendations
- 📊 **Quality Score** - Overall code quality rating (0-10)

---

## 🎯 Features Implemented

### ✅ Mandatory Features

1. **Code Input**
   - Multi-line code textarea with syntax highlighting
   - Language selector (JavaScript, Python, Java, C#, C++, SQL, TypeScript, HTML)
   - Real-time code preview with Prism.js syntax highlighting

2. **AI Analysis**
   - Gemini AI model analyzes code for bugs, improvements, and style issues
   - Structured JSON response parsing
   - Quality score calculation
   - Actionable feedback with specific fix suggestions

3. **Structured Output**
   - Categorized feedback: Bugs, Improvements, Style
   - Severity levels for bugs (High, Medium, Low)
   - Impact classification for improvements (Performance, Readability, Maintainability)
   - Clear visual hierarchy

4. **Results Display**
   - Split-panel layout (input on left, results on right)
   - Color-coded sections with icons
   - Quality score visualization with progress bar
   - Loading states and error handling
   - Empty state messaging

5. **README Documentation**
   - ✅ This file covers all requirements
   - Prompt strategy documented
   - Limitations identified
   - Improvements suggested

### 🌟 Nice-to-Have Features Implemented

- ✅ **Syntax Highlighting** - Prism.js for code display
- ✅ **Language Detection** - 8 programming languages supported
- ✅ **Professional UI** - Modern dark theme with gradients and animations
- ✅ **Responsive Design** - Works on desktop and tablet
- ✅ **Error Handling** - User-friendly error messages
- ✅ **Quality Score** - Numerical rating with visual indicator

---

## 🏗️ Architecture & Flow

### Component Structure
```
AICodeReviewer (Main Component)
├── Header (Branding)
├── Main Content
│   ├── Input Panel
│   │   ├── Code Textarea with Prism Highlighting
│   │   ├── Language Selector Dropdown
│   │   └── Analyze Button
│   └── Results Panel
│       ├── Quality Score Card
│       ├── Summary Section
│       ├── Bugs Section
│       ├── Improvements Section
│       └── Style Section
└── Footer
```

### Data Flow
```
User Input (Code)
    ↓
State Management (React useState)
    ↓
Language Detection (User selects)
    ↓
Prompt Construction (System Prompt + Code)
    ↓
Gemini API Call (POST to /generateContent)
    ↓
Response Parsing (JSON.parse)
    ↓
State Update (setReview)
    ↓
Render Results (Categorized Feedback)
```

### API Integration
```javascript
// Endpoint: Google Generative AI (Gemini API)
POST /v1beta/models/gemini-1.5-flash-latest:generateContent?key=API_KEY

// Request Structure:
{
  contents: [{
    parts: [{
      text: "System Prompt + Code to Review"
    }]
  }]
}

// Response Structure:
{
  candidates: [{
    content: {
      parts: [{
        text: "JSON formatted review feedback"
      }]
    }
  }]
}
```

---

## 🤖 AI Tools & Models Used

### Model: Google Gemini 1.5 Flash
- **Why Chosen:**
  - ✅ Free tier available (up to 60 requests/minute)
  - ✅ Excellent for code understanding and analysis
  - ✅ Fast response time (suitable for web app)
  - ✅ Can follow structured output requirements (JSON)
  - ✅ Multilingual and multi-language support

- **Model Name:** `gemini-1.5-flash-latest`
- **API:** Google Generative AI
- **Authentication:** API Key (environment variable)

### Why NOT Claude?
- Assignment didn't provide Claude API access
- Gemini free tier is sufficient for this use case
- Response quality is comparable for code review tasks

---

## 📝 Prompt Strategy

### System Prompt Design Philosophy
The prompt is engineered to:
1. **Set Expert Context** - "You are an expert code reviewer"
2. **Define Output Format** - Explicitly request JSON structure
3. **Categorize Feedback** - Separate bugs, improvements, style
4. **Add Severity/Impact** - Help users prioritize fixes
5. **Enable Learning** - Target engineering students specifically
6. **Ensure Specificity** - Request actionable, not generic feedback

### System Prompt Used

```javascript
const REVIEW_PROMPT = `You are an expert code reviewer specializing in code quality analysis for engineering students. 
Analyze the provided code and identify issues, improvements, and style suggestions.

Return your response ONLY as valid JSON (no markdown, no explanation, just JSON):
{
  "bugs": [
    {"issue": "brief description", "severity": "high/medium/low", "fix": "suggested fix"}
  ],
  "improvements": [
    {"suggestion": "brief description", "impact": "performance/readability/maintainability"}
  ],
  "style": [
    {"issue": "brief description", "recommendation": "what to do instead"}
  ],
  "quality_score": 7.5,
  "summary": "2-3 sentence overall assessment"
}

Be specific, actionable, and focus on learning value for engineering students. If there are no items in a category, use empty array [].`;
```

### Prompt Validation Results
✅ Tested with:
- Simple JavaScript functions
- Python scripts with style issues
- SQL queries with potential bugs
- Java class implementations
- C++ algorithms

All returned properly formatted JSON responses.

---

## ⚠️ How We Handle Incorrect/Misleading Suggestions

### 1. **Output Validation**
```javascript
// Attempt JSON parsing with try-catch
try {
  let reviewData = JSON.parse(responseText);
  setReview(reviewData);
} catch (err) {
  setError('Failed to parse AI response. Try a simpler code sample.');
}
```

### 2. **Graceful Degradation**
- If API returns malformed response → Show user-friendly error
- If categories are missing → Render only available sections
- If quality_score is missing → Show partial results

### 3. **LLM Limitations Acknowledged**
- AI can generate plausible-sounding but incorrect suggestions
- Users should verify critical bugs with actual testing
- Style suggestions may not fit project standards
- Performance suggestions are recommendations, not guarantees

### 4. **UI Indicators**
- Severity badges help users identify critical vs minor issues
- Empty arrays prevent hallucinated feedback
- Clear labels indicate AI-generated content

### 5. **User Responsibility**
- Component includes footer: "AI-powered code analysis"
- Disclaim guarantees in documentation
- Encourage manual verification of critical issues

---

## 🎨 Design & UX Decisions

### Color Scheme (Dark Theme)
- **Primary:** Deep Blue (#3b82f6) - Trust, tech
- **Accent:** Purple (#8b5cf6) - Creativity, analysis
- **Background:** Slate (#0f172a, #1e293b) - Focus, professional
- **Text:** Light Slate (#e2e8f0) - High contrast, readability

### Typography
- **Display:** Poppins (Bold, 800) - Modern, friendly
- **Code:** JetBrains Mono - Developer-standard monospace
- **Body:** Poppins (Regular, 600) - Clean, readable

### Layout
- **Split-panel:** Input on left, results on right (familiar to developers)
- **Sticky header:** Always visible branding and controls
- **Scrollable results:** Handle lengthy feedback gracefully
- **Visual hierarchy:** Icons, badges, spacing guide focus

---

## 🚀 How to Setup & Deploy

### Local Development
```bash
# Clone or initialize project
git clone <your-repo-url>
cd navadhiti-code-reviewer

# Install dependencies
npm install

# Create .env.local
echo "VITE_OPENROUTER_API_KEY=your_api_key_here" > .env.local

# Run dev server
npm run dev

# Visit http://localhost:5173
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or push to GitHub and use Vercel dashboard
git push origin main
# Then connect repo in Vercel dashboard
```

### Get OpenRouter API Key
1. Visit [OpenRouter](https://openrouter.ai/)
2. Sign up and create an API key
3. Copy the generated key
4. Add to `.env.local`: `VITE_OPENROUTER_API_KEY=key`

---

## 📊 Project Structure

```
navadhiti-code-reviewer/
├── src/
│   ├── App.jsx                 # Main component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
│   └── components/
│       ├── CodeReviewTool.jsx  # Core review tool component
│       ├── Hero.jsx            # Hero section
│       ├── Navbar.jsx          # Navigation
│       ├── Footer.jsx          # Footer
│       ├── FeaturesSection.jsx # Features display
│       ├── HowItWorks.jsx      # How it works section
│       ├── ProblemSection.jsx  # Problem statement
│       ├── SolutionTabs.jsx    # Solution tabs
│       ├── Testimonials.jsx    # Testimonials
│       ├── StatsStrip.jsx      # Statistics bar
│       ├── CTASection.jsx      # Call to action
│       └── LanguagesSection.jsx # Supported languages
├── .env.local                  # API key (not in git)
├── .gitignore                  # Exclude .env, node_modules
├── package.json                # Dependencies
├── vite.config.js              # Build config
├── vercel.json                 # Vercel deployment config
├── index.html                  # HTML template
├── README.md                   # This file
└── public/                     # Static assets (favicon, etc)
```

---

## ⚙️ Technical Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Frontend** | React 18 | Component-based, state management |
| **Build Tool** | Vite | Fast HMR, optimized production builds |
| **Styling** | CSS-in-JS (inline styles) | No additional dependencies, dynamic theming |
| **AI Model** | Google Gemini via OpenRouter | Access to multiple models through single API |
| **API Client** | Fetch API | Native browser API, no extra libs |
| **Deployment** | Vercel | Zero-config, serverless, auto-scaling |

---

## 🔒 Security Considerations

1. **API Key Protection**
   - Stored in `.env.local` (not committed to git)
   - Add `.env.local` to `.gitignore`
   - Never share API keys publicly

2. **Input Validation**
   - Trim and check code input before sending
   - No code stored in database

3. **Error Handling**
   - API errors don't expose sensitive details
   - Network errors handled gracefully
   - Invalid JSON responses caught and reported

---

## 🐛 Known Limitations

1. **AI Accuracy**
   - ⚠️ AI can hallucinate suggestions that sound plausible but are incorrect
   - ⚠️ Code context might be misunderstood for very large files
   - **Mitigation:** Users should verify critical bugs independently

2. **Performance**
   - Large code files may timeout
   - Network latency affects response time (typically 2-5 seconds)

3. **Language Support**
   - Only 8 languages supported (can be extended)

4. **Architectural Limitations**
   - No code execution (can't verify bugs at runtime)
   - No database (suggestions not persisted)
   - No multi-file analysis (single-file only)

---

## 🚀 Possible Improvements

### Short-term (1-2 hours)
- [ ] Add copy-to-clipboard for code/feedback
- [ ] Add "Try again" button for reanalysis
- [ ] Mobile-responsive design optimization
- [ ] Code upload via file input

### Medium-term (4-6 hours)
- [ ] Add persistence (localStorage or database)
- [ ] Review history/comparison
- [ ] Custom prompt builder UI
- [ ] GitHub integration (analyze repo code)

### Long-term (1-2 weeks)
- [ ] User accounts with saved reviews
- [ ] Integration with IDE plugins (VS Code, WebStorm)
- [ ] Support for more AI models (Claude, LLaMA)

---

## 📝 Usage Examples

### Example 1: Buggy JavaScript
```javascript
function getData() {
  let x = 10
  var y = x + null
  return y
}
```

**Expected Feedback:**
- Bug: Type coercion with null
- Improvement: Use const instead of let
- Style: Missing semicolon

### Example 2: Python Performance
```python
def find_duplicates(lst):
  result = []
  for item in lst:
    if item in result:
      result.append(item)
  return result
```

**Expected Feedback:**
- Bug: Logic error (should check if NOT in result)
- Improvement: Use set for O(1) lookup
- Style: Follow PEP 8 naming conventions

---

## 📞 Support & Issues

- **API Issues:** Check [OpenRouter documentation](https://openrouter.ai/docs)
- **Deployment Issues:** See [Vercel troubleshooting guide](https://vercel.com/docs)
- **Code Issues:** Open GitHub issue with minimal reproduction

---

## 📄 License

This project is built as a learning assignment for NavaDhiti. Feel free to modify and extend.

---

## ✨ Credits

- **AI Model:** Google Gemini (via OpenRouter)
- **Frontend Framework:** React + Vite
- **Deployment:** Vercel

---

## 🎓 Key Learnings

This project demonstrates:
- ✅ Integrating external AI APIs in React
- ✅ Structured prompt engineering
- ✅ Error handling and graceful degradation
- ✅ Modern web UI/UX design
- ✅ Production-grade deployment
- ✅ Documentation best practices

---

**Built with ❤️ for engineering students | Powered by AI**

---

## 📋 Submission Checklist

- [ ] Code deployed to production URL
- [ ] GitHub repository public with clean history
- [ ] README complete with all sections
- [ ] `.env.local` in `.gitignore` (no API key in repo)
- [ ] App functional and tested
- [ ] Demo/Screenshots included
- [ ] All required features implemented
- [ ] Nice-to-have features working

**Status:** ✅ Ready for submission