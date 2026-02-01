/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */


export interface Env {
	AI: {
	  run: (model: string, input: any) => Promise<any>;
	};
  }
  



const mockFeedback = [
	{
	  id: "fb_001",
	  source: "GitHub",
	  text: "Confused about Workers AI pricing and usage limits. Docs don’t explain the difference clearly.",
	},
	{
	  id: "fb_002",
	  source: "Support",
	  text: "Getting 1101 errors during local development is frustrating and the error message isn’t helpful.",
	},
	{
	  id: "fb_003",
	  source: "Community",
	  text: "D1 local setup took longer than expected. Had to jump between multiple docs.",
	},
	{
	  id: "fb_004",
	  source: "Twitter",
	  text: "Cloudflare Workers are fast, but onboarding feels overwhelming for first-time users.",
	},
	{
	  id: "fb_005",
	  source: "GitHub",
	  text: "Would love clearer examples for common Workers + KV use cases.",
	},
  ];
  


export default {
	async fetch(request: Request, env: Env): Promise<Response> {

		const url = new URL(request.url);

		if (url.pathname === "/seed") {
			return new Response(
			  JSON.stringify(
				{
				  message: "Mock feedback seeded successfully",
				  count: mockFeedback.length,
				  feedback: mockFeedback,
				},
				null,
				2
			  ),
			  {
				headers: { "Content-Type": "application/json" },
			  }
			);
		  }
		  
		
		  if (url.pathname === "/analyze") {
			const feedbackText = mockFeedback
			  .map((f) => `Source: ${f.source}\nFeedback: ${f.text}`)
			  .join("\n\n");
		  
			const aiResponse = await env.AI.run(
			  "@cf/meta/llama-3-8b-instruct",
			  {
				messages: [
				  {
					role: "system",
					content:
					  "You are a product analyst helping a Product Manager understand customer feedback.",
				  },
				  {
					role: "user",
					
					
				
					content: `
					You MUST return a single valid JSON object.
					DO NOT include markdown.
					DO NOT include explanations.
					DO NOT include backticks.
					
					Return this exact shape:
					
					{
					  "themes": [
						{
						  "theme": string,
						  "sentiment": "Positive" | "Neutral" | "Negative",
						  "urgency": "High" | "Medium" | "Low",
						  "summary": string,
						  "examples": string[]
						}
					  ]
					}
					
					Analyze the following feedback:
					
					${feedbackText}
					`,
					


				  },
				],
			  }
			);


		  
			let parsed;

			try {
			  parsed =
				typeof aiResponse.response === "string"
				  ? JSON.parse(aiResponse.response)
				  : aiResponse.response;
			} catch (error) {
			  parsed = {
				error: "AI returned invalid JSON",
				raw_response: aiResponse.response,
			  };
			}
			
			return new Response(JSON.stringify(parsed, null, 2), {
			  headers: { "Content-Type": "application/json" },
			});
			






		  }
		  

		
		  if (url.pathname === "/brief") {
			const feedbackText = mockFeedback
			  .map((f) => `Source: ${f.source}\nFeedback: ${f.text}`)
			  .join("\n\n");
		  
			const aiResponse = await env.AI.run(
			  "@cf/meta/llama-3-8b-instruct",
			  {
				messages: [
				  {
					role: "system",
					content:
					  "You are a senior Product Manager summarizing customer feedback for internal stakeholders.",
				  },
				  {
					role: "user",
					content: `
		  Write a concise Daily Product Feedback Brief for a PM.
		  
		  Include:
		  1. Top 3 issues (ranked by urgency)
		  2. Why each issue matters
		  3. Suggested PM action for each issue
		  
		  Use clear, direct language.
		  No markdown. No bullet symbols. Short paragraphs.
		  
		  Feedback:
		  ${feedbackText}
					`,
				  },
				],
			  }
			);
		  
			const briefText =
			  typeof aiResponse.response === "string"
				? aiResponse.response
				: JSON.stringify(aiResponse.response, null, 2);
		  
			const html = `
			  <html>
				<head>
				  <title>Daily Feedback Brief</title>
				  <style>
					body {
					  font-family: Arial, sans-serif;
					  max-width: 800px;
					  margin: 40px auto;
					  line-height: 1.6;
					}
					h1 {
					  margin-bottom: 10px;
					}
					p {
					  margin-bottom: 16px;
					}
				  </style>
				</head>
				<body>
				  <h1>Daily Product Feedback Brief</h1>
				  <p><em>Generated automatically from customer feedback</em></p>
				  <hr />
				  <p>${briefText.replace(/\n/g, "<br/>")}</p>
				</body>
			  </html>
			`;
		  
			return new Response(html, {
			  headers: { "Content-Type": "text/html" },
			});
		  }
		  
		  return new Response("Feedback Brief Worker is running");
		},
	};
	
		
