// Edit your portfolio here. Save, then refresh index.html.
const bio = [
  "I'm originally from Wrentham, Massachusetts, and currently a sophomore studying Computer Science at the Georgia Institute of Technology, concentrating in Modeling & Simulation and Cybersecurity & Privacy.",
  "I'm drawn to the intersection of technical problem-solving and business strategy, particularly in roles where I can apply my skills in software engineering and cybersecurity to help organizations innovate and grow. Ultimately, I want to use technology to create meaningful, lasting change in the communities around me.",
  "Outside of academics, I'm an avid skier, a huge fan of ’90s rock, and currently working toward my skydiving certification."
]
const github = 'https://github.com/addisonlewis9'
const email = 'alewis357@gatech.edu'
const linkedin = 'https://www.linkedin.com/in/addison-lewis9/'
const resume = 'Addison-Lewis.pdf'
// Add repo: 'https://...' or demo: 'https://...' to a project when available.
const projects = [
 {id:'risk', art:'30', title:'Quant Portfolio Risk Simulator', tools:'Python · Streamlit · yfinance · Plotly',
 demo:'https://quant-portfolio-risk-simulator.streamlit.app/explorer', repo:'https://github.com/addisonlewis9/quant-portfolio-risk-simulator',
 intro:'How does one stock change the risk of a whole portfolio?',
 detail:'I built a Streamlit app to compare historical returns and volatility across portfolios of up to five stocks. Change the weights to see how each stock contributes to returns and how a $10,000 portfolio would have performed over your chosen dates.'},
 {id:'rush', art:'1207', title:'AKPsi Recruitment', tools:'React · TypeScript · Vite',
 demo:'https://addisonlewis9.github.io/gtakpsi-rush-demo/', repo:'https://github.com/addisonlewis9/gtakpsi-rush-demo',
 intro:'My business fraternity needed a way to keep track of hundreds of recruitment evaluations.',
 detail:'I worked with the GT AKPsi software team on a platform for evaluating over 200 prospective members. This demo uses fictional applicants. Choose Explore Demo, then Sign In to try the dashboard, simulated voting and sorting board.'},
 {id:'privacy', art:'822', title:'Fine Print · Privacy Scanner', demo:'https://addisonlewis9.github.io/fine-print/', repo:'https://github.com/addisonlewis9/fine-print', demoLabel:'Live demo', tester:'https://addisonlewis9.github.io/fine-print/popup.html', policy:'https://gist.github.com/addisonlewis9/fa30000c1ae62acd525c353b6112a7ad', tools:'JavaScript · Chrome API',
 intro:'I wanted to know what I was agreeing to without digging through an entire privacy policy.',
 detail:'I built a Chrome extension that highlights clauses about data sharing, tracking, and retention and shows the original wording. Its optional corner widget flags consent prompts and lists the domains a page loads resources from. Try the demo with sample sites or scan a public policy in your browser. No installation needed.'}
]
const experience = [
 ['Sep 2025 – Dec 2025', 'Atlanta, GA', '360 Intelligence Diagnostics', 'AI Product Management Intern', [
   'Helped coordinate the launch of an AI diagnostic product on AWS Marketplace.',
   'Analyzed data from 300+ eye exams and presented findings to the business team.',
   'Reached out to 200+ healthcare providers to learn what they needed and where the product could improve.'
 ]],
 ['May 2025 – Jul 2025', 'Boston, MA', 'Massachusetts State House', 'Legislative Research Intern', [
   'Researched legislation and regulations for Representative Marcus Vaughn’s office and wrote 40+ policy memos.',
   'Responded to 180+ constituent inquiries, explaining how state regulations applied to residents’ concerns.',
   'Created targeted posts and engaged with readers, helping grow the office’s social media presence by 50% in three months.'
 ]],
 ['May 2024 – Sep 2024', 'Foxboro, MA', 'Eleven-0 Pickleball', 'Web Development Intern', [
   'Led the development and launch of the company’s first website.',
   'Added online shopping so customers could buy directly from the company, contributing to a 17% increase in overall revenue.',
   'Compared 10 companies to identify market trends and opportunities for growth.'
 ]]
]
const certificates = [
 ['Responsible Conduct of Research','CITI Program · RCR Basic Course · Georgia Institute of Technology','Oct 21, 2026','https://www.citiprogram.org/verify/?w03b64a75-3bd9-4ba7-8b40-926ccf8d9445-80458003'],
 ["Web Design for Social Good","Girls Who Code","Aug 2024","https://hq.girlswhocode.com/verify/e61af72e-62c4-4558-a173-508d784f93e8"],
 ["Intro to Cryptography","Girls Who Code","","https://hq.girlswhocode.com/verify/bda594b9-6b27-4146-8c8e-b1bec89076ed"],
 ["Intro to Machine Learning","Girls Who Code","","https://hq.girlswhocode.com/verify/dc91d0bb-2687-4322-88b5-ddf112429135"],
 ["Intro to Cybersecurity","Girls Who Code","","https://hq.girlswhocode.com/verify/11c6e44d-940f-44a8-a34e-4576ca8c4343"],
 ["Beginner JavaScript","Girls Who Code","","https://hq.girlswhocode.com/verify/e0328c1c-7d87-4054-8da2-0d26f6632cb6"],
 ["Beginner HTML and CSS","Girls Who Code","","https://hq.girlswhocode.com/verify/2c3a1db9-9cf9-41c4-832b-0b1fb5a99b7b"],
 ['Coca-Cola Leader Lab','Leadership Certification','Jun 9, 2024','leadership.pdf']
]
// Title, artist, Spotify track ID. Order here sets the mix.
const tracks = [
  ["Out of Touch","Daryl Hall & John Oates","7o67roCVsFiCt7Cf0ZLOJq"],
  ["Iris","The Goo Goo Dolls","3zTZq2fhkwcCkMaj6U9KSh"],
  ["Come On Eileen","Dexys Midnight Runners","5b7BtE1uhMCnJSSJvZdIwq"],
  ["Come As You Are","Nirvana","2RsAajgo0g7bMCHxwH3Sk0"],
  ["The Pretender","Foo Fighters","6HNruFQlzQx4ulL4ppRLYI"],
  ["Better Man","Pearl Jam","2B98ljvzqpCVgt5reTHq28"],
  ["Hemorrhage (In My Hands)","Fuel","5xzGFJKGEcdlbwKloFAKHz"],
  ["Every Breath You Take","The Police","1JSTJqkT5qHq8MDJnJbRE1"],
  ["Best of You","Foo Fighters","1sn6iOK93jnp0Hn5BnNOXy"],
  ["Interstate Love Song","Stone Temple Pilots","3wOIAeln5eJ1g6xYSmgO1e"],
  ["Say It Ain’t So","Weezer","1zMLwyVX7OuVEsHPAzMS2j"],
  ["How’s It Going to Be","Third Eye Blind","3Uvx1TO0Kg5HgGPk58lHXv"],
  ["Help!","The Beatles","6EdSN1iGtLPhcz43QDRkdK"],
  ["Layla","Derek & The Dominos","49dGscQTKR83nQ2Lqo2PHT"],
  ["Nutshell","Alice In Chains","2JuasWPUodaUxf5nwNpciQ"],
  ["Bound for the Floor","Local H","0KRMuoEIFnxQRcJcX2jyYq"],
  ["I Don’t Want to Be","Gavin DeGraw","27XhXvZmIsDXyl9LAoor1o"],
  ["I Was Made for Lovin’ You","KISS","5w0VUEJkROEEcuq3g8xrkw"],
  ["Black","Pearl Jam","5Xak5fmy089t0FYmh3VJiY"],
  ["Hunger Strike","Temple of the Dog","4MPhHS8R9InzNsW1I9sFkJ"],
  ["Juke Box Hero","Foreigner","36pZxKmJUcSS6MHIekvCVi"],
  ["Somebody Told Me","The Killers","4ZGalcRnK9UyaBer8B7Tgp"],
  ["Stacy’s Mom","Fountains of Wayne","3BlPhPAG2NsQsGIs5mhEeg"],
  ["Island in the Sun","Weezer","066SccCqxkLjN4N3hPUvjh"],
  ["All the Small Things","blink-182","4SB6pdnvMVDB1XnkNjdn9m"]
]
