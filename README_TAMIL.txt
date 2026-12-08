FOODORA – STAGE 2 (FASTAPI + CRUD)
==================================

இந்த ZIP-ல் உள்ளவை:
1. backend/main.py       - FastAPI backend; Food CRUD APIs
2. backend/requirements.txt - Python packages
3. backend/render.yaml   - Render deployment configuration
4. foodora-api.js        - உங்கள் frontend-ல் backend API-ஐ call செய்ய உதவும் helper
5. API_TESTING.txt       - API endpoint மற்றும் sample request விவரங்கள்

முக்கியம்:
- இது Stage 2 மட்டும். AI Chatbot சேர்க்கப்படவில்லை.
- உங்கள் பழைய index.html, style.css, script.js files-ஐ இது மாற்றாது.
- GitHub Pages frontend மட்டும் Python FastAPI-ஐ இயக்காது.
  FastAPI backend-ஐ தனியாக Render போன்ற Python hosting service-ல் deploy செய்ய வேண்டும்.
- Render persistent disk configuration சேர்க்கப்பட்டுள்ளது. Persistent disk இல்லாமல்
  SQLite database data restart/redeploy நேரத்தில் இழக்கப்படலாம்.
- Deploy ஆன பிறகு backend URL-ஐ foodora-api.js-ல் API_BASE_URL இடத்தில் மாற்ற வேண்டும்.
- Frontend-ல் API helper-ஐ சேர்த்த பிறகு, உங்கள் existing food display/add/edit/delete
  JavaScript functions-ஐ API calls-க்கு இணைக்க வேண்டும். அது உங்கள் தற்போதைய script.js
  இல்லாமல் தானாகச் செய்யப்படாது.

Deploy:
1. இந்த ZIP-ஐ extract செய்யவும்.
2. backend folder-இல் உள்ள main.py, requirements.txt, render.yaml ஆகியவற்றை
   உங்கள் GitHub FOODORA repository-யின் root-ல் உள்ள backend folder-க்கு upload செய்யவும்.
3. Render-ல் New Blueprint / deploy from Git repository மூலம் repository-ஐ இணைக்கவும்.
   render.yaml configuration-ஐ Render பயன்படுத்தும்.
4. Deploy முடிந்ததும் backend URL-ஐ திறந்து /docs சேர்க்கவும்.
   உதாரணம்: https://YOUR-FOODORA-API.onrender.com/docs
5. foodora-api.js-ல் API_BASE_URL-ஐ உண்மையான backend URL-ஆக மாற்றவும்.
6. foodora-api.js-ஐ உங்கள் frontend-ல் சேர்த்து, UI buttons/forms-ஐ API functions-உடன்
   இணைக்கவும்.

API documentation:
FastAPI Swagger UI: /docs
Health check: /health
