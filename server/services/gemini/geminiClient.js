const { GoogleGenAI } = require("@google/genai");
const { safeParseJsonResponse } = require("../../utils/json");
const genAI = new GoogleGenAI(process.env.GEMINI_API_KEY||'');

async function generateContentJSON({youtubeUrl,prompt,schema}){
  
  const result=await genAI.models.generateContent({
    model:"gemini-2.5-flash",
    contents:[prompt,{fileData:{mimeType:"video/youtube",fileUri:youtubeUrl}}],
    config:{responseMimeType:"application/json",responseSchema:schema}
  });
  const txt=result?.candidates?.[0]?.content?.parts?.[0]?.text||'';
  // const jsonStr=txt.replace(/^```json\n?/,'').replace(/\n?```$/,'');
  // const parsed=safeParseJsonResponse(jsonStr);
  const ret=JSON.parse(JSON.stringify(txt));
  return ret;
}
module.exports={generateContentJSON};