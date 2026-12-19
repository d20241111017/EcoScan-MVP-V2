EcoScan MVP V2 – ByteMind
 1. Project Overview
EcoScan is an AI-powered waste-sorting assistant developed by group ByteMind for Kolej Za'ba (KZ), Universiti Pendidikan Sultan Idris (UPSI). The system helps students and other college users identify different types of waste, understand proper disposal methods and locate waste bins around Kolej Za'ba. EcoScan MVP V2 aims to make waste separation easier by providing AI-based guidance, recycling information and bin location assistance through a user-friendly interface including refences.

2. How the AI Works
EcoScan uses Google Gemini through the Gemini API to process users' text questions and waste images. When a user submits a question or waste image, the system retrieves relevant information from its knowledge base (RAG) and combines it with the EcoScan system prompt. Gemini then uses this information to generate a response in simple Bahasa Melayu.
Each request includes:
1. System Prompt: Provides the AI with instructions, waste-sorting rules, response formats and limitations.
2. RAG References: Supplies relevant facts selected from seven official Malaysian sources.
3. User Input: Contains the user's text question or submitted waste image.

The AI provides waste identification, bin recommendations and disposal guidance based on the available information.

3. Main Features
- Scan Waste:
Allows users to submit waste images through the scanning interface to receive waste identification and disposal guidance.

- AI Chatbot:
Provides information about waste separation, recycling rules, waste materials and proper disposal methods in Bahasa Melayu.

- Find Bin:
Helps users locate recycling and general waste bins around Kolej Za'ba based on their selected block or location through the qr code in the trash.
- Bin Reports:
Allows users to report full waste bins by providing the relevant block, bin type and location information.
- User Registration:
Allows users to select their role and residential block. Phone number submission is optional.

## 4. Project Scope

EcoScan MVP V2 is designed specifically for Kolej Za'ba, UPSI.

The system supports the following user roles:
- Students
- Cleaning staff
- Fellows
- Visitors

The chatbot provides information about waste sorting, recycling, waste disposal and bin locations within Kolej Za'ba.

5. Guidelines

- EcoScan provides guidance based on the bin categories on types of waste.
-EcoScan provides official sources that can be reliably consulted.
- EcoScan provides How to Use EcoScan.


**Note:** At Kolej Za'ba, the recycling bin for plastic and metal is pink instead of orange. Users should follow the actual bin labels and EcoScan's location guidance.

6. How RAG Supports EcoScan
Retrieval-Augmented Generation (RAG) is used to provide relevant reference information to the AI before it generates an answer.
EcoScan retrieves facts related to the user's question from seven official Malaysian sources:

MBPJ : https://www.mbpj.gov.my/ms/soalan-lazim

MKN : https://www.mkn.gov.my/web/ms/2025/01/05/pengasingan-sampah-untuk-kelestarian-alam/

JAS : https://ewaste.doe.gov.my/ms/apakah-e-waste/

SWCorp: https://www.swcorp.gov.my/laman-info-3r/

KPKT : https://www.kpkt.gov.my/kpkt/resources/user_1/GALERI/PDF_PENERBITAN/BLUEPRINT/BLUEPRINT_EKONOMI_KITARAN_SISA_PEPEJAL_DI_MALAYSIA_2025_2035.pdf

KASA : https://faolex.fao.org/docs/pdf/mal220769E.pdf

NRES: https://bernama.com/en/news.php?id=2535558

The retrieved information is combined with the system prompt and supplied to Gemini to support more relevant and reliable waste-disposal guidance.

7. Technologies Used

Google Gemini API: Processes text and image inputs and generates AI responses.

HTML, CSS and JavaScript: Used for the web application interface and functionality.

Google Apps Script: Connects EcoScan with Google Sheets.

Google Sheets: Stores user registration, scan records, feedback and full-bin reports.

Cloudflare Workers: Used to host and deploy the web application.

8. Data Management

EcoScan uses Google Sheets to store and manage application data.

The Google Sheets integration supports the following data categories:

ecoscan-users – User registration information.
ecoscan-scans – User questions, submitted images, AI bin recommendations and RAG sources.
ecoscan-feedback – Feedback on AI responses.
ecoscan-binfull – Full-bin reports and their status.

The public Bin Reports page only displays selected report information and does not return user IDs, roles or phone numbers.

9. Project Files

The repository contains the project documentation and application source files.

README.md : Project overview and documentation.

index.html : Main web application source code.

system-prompt-v2.txt : EcoScan AI system instructions.

changes-mvp-v1-to-v2.md : Summary of improvements from MVP V1 to MVP V2.

gemini-integration.js : Gemini API integration code.

EcoScan_GoogleSheet_AppsScript_V2.gs : Google Sheets integration code.

rag-sources/ : RAG reference documents, if included.


10. Project Information

Project Name: EcoScan MVP V2
Project Group: ByteMind
Course: DEI3033 – Artificial Intelligence
Institution: Universiti Pendidikan Sultan Idris (UPSI)
Target Location: Kolej Za'ba (KZ)

EcoScan aims to encourage responsible waste separation and improve recycling awareness among the Kolej Za'ba community
