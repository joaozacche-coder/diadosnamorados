'use server';
/**
 * @fileOverview Um assistente de IA para gerar ou refinar textos românticos em português.
 *
 * - generateRomanticContent - Uma função que orquestra a geração ou refinamento de conteúdo romântico.
 * - GenerateRomanticContentInput - O tipo de entrada para a função generateRomanticContent.
 * - GenerateRomanticContentOutput - O tipo de retorno para a função generateRomanticContent.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateRomanticContentInputSchema = z.object({
  contentType: z
    .enum(['loveLetter', 'timelineDescription', 'photoCaption', 'sonnet'])
    .describe('O tipo de conteúdo romântico a ser gerado ou refinado (carta de amor, descrição da linha do tempo, legenda de foto ou soneto).'),
  context: z
    .string()
    .describe(
      'Detalhes, sentimentos, memórias ou eventos específicos para incluir no texto. Quanto mais detalhes, melhor para um resultado personalizado.'
    ),
  existingText: z
    .string()
    .optional()
    .describe('Texto existente que o modelo deve refinar (opcional).'),
});
export type GenerateRomanticContentInput = z.infer<typeof GenerateRomanticContentInputSchema>;

const GenerateRomanticContentOutputSchema = z.object({
  generatedText: z.string().describe('O texto romântico gerado ou refinado em português.'),
});
export type GenerateRomanticContentOutput = z.infer<typeof GenerateRomanticContentOutputSchema>;

export async function generateRomanticContent(
  input: GenerateRomanticContentInput
): Promise<GenerateRomanticContentOutput> {
  return generateRomanticContentFlow(input);
}

const generateRomanticPrompt = ai.definePrompt({
  name: 'generateRomanticPrompt',
  input: { schema: GenerateRomanticContentInputSchema },
  output: { schema: GenerateRomanticContentOutputSchema },
  prompt: `Você é um poeta romântico e escritor experiente, especializado em criar textos apaixonados em português, com um estilo que remete à elegância e sensibilidade dos grandes poetas. Sua tarefa é gerar ou refinar um texto romântico para uma pessoa amada, com foco em expressar carinho, admiração e amor profundo para o Dia dos Namorados.

Tipo de Conteúdo Desejado: {{{contentType}}}

Contexto e Detalhes Importantes:
{{{context}}}

{{#if existingText}}
Existe um texto inicial que você deve refinar. Mantenha a ideia central, mas eleve a linguagem, tornando-o mais poético, emocionante e adequado ao estilo romântico que se espera. Explore metáforas e expressões líricas:
Texto Existente:
{{{existingText}}}
{{else}}
Não há texto existente. Crie um texto original e inspirador baseado exclusivamente no contexto fornecido. Utilize uma linguagem rica e evocativa para tocar o coração da pessoa amada.
{{/if}}

Certifique-se de que o tom seja genuinamente romântico, sincero e adequado para celebrar o amor no Dia dos Namorados no Brasil. O resultado deve ser direto para o campo 'generatedText' do JSON de saída.`,
});

const generateRomanticContentFlow = ai.defineFlow(
  {
    name: 'generateRomanticContentFlow',
    inputSchema: GenerateRomanticContentInputSchema,
    outputSchema: GenerateRomanticContentOutputSchema,
  },
  async (input) => {
    const { output } = await generateRomanticPrompt(input);
    if (!output) {
      throw new Error('Failed to generate romantic content.');
    }
    return output;
  }
);
