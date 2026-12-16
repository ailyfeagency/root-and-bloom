// Title, summary, guidance, resource keys, completion items, optional photograph.
const brandStep=['Explore Our Brands','Get to know the four product lines.','Pick one product or service from each brand and describe the kind of salon it could help.',brands.flatMap(brand=>brand[2]),brands.map(b=>'Review '+b[0]),'brands'];
const guides={
 ambassador:{name:'Bloom Ambassador',title:'Your journey starts here.',subtitle:'Learn the products. Build relationships. Help beauty professionals bloom.',manager:'Account Manager',
 quick:[['Brand training',5,'leaf'],['Product ordering',4,'bag'],['Compensation questions','earning','file'],['Referral tools',7,'chat'],['Courses & workshops','courses','calendar']],
 steps:[
 ['Welcome to Root & Bloom','Get oriented and discover your role.','Learn how Root & Bloom supports salon professionals and where you fit in as a Bloom Ambassador.',['intro','ambassador'],['Review the mission and your role'],'philosophy-sunflower-collective-640'],
 ['Meet Your Account Manager','Plan your first conversation.','Use your introduction email to schedule a meeting. If you have not been introduced, contact Root & Bloom to find your Account Manager.',['meeting','contact'],['Meet your Account Manager','Agree on a way to stay in touch']],
 ['Understand How You Earn','Review the program and your agreement.','Ask your Account Manager for the current compensation guide and agreement. Review initial and ongoing commissions together.',['earning','contact'],['Review the current terms','Note questions for your Account Manager']],
 ['Get Products in Your Hands','Explore the Bloom Bag and both shops.','Ask for the latest Bloom Bag flyer. Compare the recommendations with what you already use before deciding what to try.',['product','shop','east'],['Review recommended products','Share your product list with your Account Manager'],'partner-natulique'],
 brandStep,
 ['Learn How to Prospect','Find a natural way to introduce the brand.','Think of a stylist or salon owner who could benefit from your experience. Practice an opening question before reaching out.',['prospect','courses'],['Practice a conversation','Plan your first introduction'],'independent-visionary-640'],
 ['How to Enter Leads','Pass an introduction to your Account Manager.','Confirm the current referral process with your Account Manager. Use the approved channel for any personal details.',['leads','contact'],['Confirm where to submit leads','Review the handoff process']]
 ]},
 accounts:{name:'Account Coordinator / Manager',title:'Grow your knowledge. Build your business.',subtitle:'Learn the systems, support your accounts and build lasting salon relationships.',manager:'Account Manager',
 quick:[['Brand training',5,'leaf'],['Systems & CRM',6,'book'],['Prospecting tools',7,'chat'],['Team calls',11,'calendar'],['Education & events',12,'book']],
 steps:[
 ['Welcome, Mission and Your Role','Learn where you fit on the team.','Get to know Root & Bloom and the responsibilities you’ll share with your Account Manager.',['intro','roles','contact'],['Review your role and support contacts'],'mission-intentional-foundations'],
 ['Meet Your Account Manager','Agree on priorities and next steps.','Use your onboarding invitation to arrange a conversation with your Account Manager. Contact the team if you need an introduction.',['lead','contact'],['Meet your Account Manager and agree on next actions']],
 ['Set Up Your Working Systems','Check email, shared files, shops and CRM access.','Locate the invitations for both business environments. Your Account Manager can help if a workspace or account is missing.',['systems','shop','east'],['Confirm access to each assigned system']],
 ['Experience the Products','Follow the ordering process from a salon’s perspective.','Review products you have tried and practice finding items in both shops. Confirm purchasing terms for your role with your Account Manager.',['product','shop','east'],['Discuss your product experience','Practice navigating both shops'],'partner-natulique'],
 brandStep,
 ['Master Account Management Systems','Practice the tasks you’ll use every day.','Ask your Account Manager for the latest tutorials for Monday, the Root & Bloom CRM, both shops and the shared library.',['tasks','systems','product'],['Find an account and check orders','Record activity and schedule a follow-up','Review your work with your Account Manager']],
 ['Learn How to Generate Accounts','Plan introductions, salon visits and networking.','Develop an initial plan for reaching new salons. Compare warm introductions with in-person visits and industry events.',['pipeline','prospect'],['Review a prospecting plan with your Account Manager'],'independent-visionary-640'],
 ['Observe Account Conversations','Learn how an experienced Account Manager handles calls.','Arrange an observation with your Account Manager. Use approved training material to study introductions, questions and decisions.',['observe','lead'],['Observe a conversation','Discuss what you want to practice']],
 ['Roleplay Practice Conversations and Follow Up','Rehearse a product discussion and an order question.','Pair up with a teammate. Try a realistic salon conversation, then practice recording the outcome.',['roleplay','tasks'],['Practice both sides of the conversation','Review next actions with your Account Manager']],
 ['Shadow In-Person Salon Education','Join an educator in the salon.','Ask your Account Manager about upcoming sessions and who can coordinate your visit.',['shadow','courses'],['Attend a session and discuss follow-up'],'mission-transformative-events'],
 ['Join Team Calls and Keep Growing','Build a weekly learning routine.','Get the private schedule from your Account Manager and choose one development resource to start with.',['routine','contact'],['Confirm your team call invitations','Choose a learning resource']],
 ['Continue Education and Attend Events','Plan your next course, gala or retreat.','Choose a professional development goal and ask for confirmed dates for upcoming events.',['events','courses','academy'],['Create an education and events plan'],'team-faces-behind-the-growth-640']
 ]}
};
