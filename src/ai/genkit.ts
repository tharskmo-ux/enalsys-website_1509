
import {genkit, Plugin} from 'genkit';
import {googleAI, GoogleAILLM} from '@genkit-ai/googleai';

const geminiPro = googleAI.model('gemini-1.5-pro-latest');

const plugins: Plugin<any>[] = [];
if (process.env.GEMINI_API_KEY) {
  plugins.push(
    googleAI({
      apiVersion: ['v1beta'],
    })
  );
}

export const ai = genkit({
  plugins,
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});


export {geminiPro};
