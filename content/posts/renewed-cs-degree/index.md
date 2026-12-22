---
title: Why Study Computer Science When AI Can Write Code?
date: 2026-12-22T00:08:00+01:00
description: "On generative AI, the value of university education, and problem-based learning."
tags: [teaching, ai]
image: cover.png
imageAlt: "Drawing of a lecture hall seen from the back. Rows of robots face the board, and the only human raises a hand."
readingTime: 12
listeningTime: 19
toc: true
---

A bike-sharing station reports twelve bikes. A moment later, a second message from the same station reports two. A dispatcher sends a van to refill the station and finds it full. The second message was older than the first.

The code did what it was asked to do. It put every report in a queue and showed them in the order they arrived. A coding agent can write that queue, along with tests that pass. None of that explains why the van is standing in front of a full station.

Someone has to notice that the last message to arrive is not always the latest news. A computer science degree is still a good place to learn that, as long as it looks at more than the finished code.

## Four Promises Under Pressure

Why spend several years studying computer science when the available tools can explain unfamiliar material and do a substantial part of the work the degree prepares you for? A university degree implicitly makes four promises: employability, certified competence, a scientific education, and a community of peers and researchers to learn in. AI puts pressure on each of them.

An employer who gives a junior developer a small change to a large system gets two things out of it. The system gains a feature, and the developer learns how the system behaves. A programming assignment works the same way. As the finished work gets cheaper, the question in both places is who still gets the experience of producing and checking it.

### Employability

A graduate asked to fix an intermittent failure may spend a day learning how to reproduce it, find out why a colleague ruled out the most obvious explanation, and end up changing a single line of code. The small change makes this a reasonable task for a beginner. Most of its value to the beginner lies in the investigation and the review that follows.

To get that experience, a beginner has to be hired first. When ChatGPT came out, software postings on Indeed in both Germany and the United States were still almost 50% above their level of February 2020 (Figure 1). By March 2025, both had dropped to less than two thirds of it. Since then the two countries have moved apart. By November 2026, the US had climbed back to 82% of the 2020 level, while Germany had fallen to 48%. Postings across all occupations were slightly above the 2020 level in both countries[^indeed2026postings].

{{< figure src="fig-postings.svg" alt="Job postings on Indeed across all experience levels" caption="**Figure 1.** Job postings on Indeed across all experience levels. Each series shows monthly means of the seasonally adjusted daily index from February 2020 through November 2026. The dotted lines mark the public release of ChatGPT. Calculated from Indeed Hiring Lab data." class="figure--essay" >}}

The drop was especially sharp for beginners. In Germany, entry-level software postings in the twelve months through July 2026 were down 70% relative to 2019[^sondergeld2026berufseinstieg]. US payroll data point in the same direction. Between November 2022 and June 2026, employment among 22- to 25-year-olds fell by about 11% in the occupations most exposed to AI and grew by about 10% in the others, while experienced workers saw no comparable gap[^brynjolfsson2026canaries].

AI is not the only suspect. Software postings started falling in 2022, before ChatGPT was released, and a German analysis of young full-time employees found a clear association with the economic slowdown but, overall, no statistically significant one with AI exposure[^arntz2026ki]. Whatever share of the decline turns out to be cyclical, the way from a degree into software work has become narrower.

Other IT jobs are changing too. Participants in a UK study described how automated monitoring and reporting was changing the work of junior analysts in security operations centers[^dsit2026cyber]. An AI system can summarize a stream of alerts and leave the analyst to decide whether something important is missing. How will a new analyst learn to spot an omission if the summary is all they ever see?

In a 2026 Bitkom survey, 55% of German companies answering a question about future IT work expected traditional entry-level tasks increasingly to disappear, while 74% expected directing and monitoring AI to become more important[^bitkom2026arbeitsmarkt]. Supervising an automated process takes exactly the experience that beginners now get fewer chances to acquire. At a university, every student can investigate a failure and defend a fix, with or without an internship.

### Certified competence

Suppose a team submits a faster implementation of a search algorithm, together with a benchmark, a test suite, and an explanation of the improvement. A teacher looking for evidence of understanding might look first at the choice of baseline and the tests of correctness. A coding agent can now contribute to those decisions as well as to the implementation.

There is early evidence of what this costs. In a controlled study reported in a September 2026 preprint, 55 computer science undergraduates completed three introductory C tasks using either ChatGPT-4.5 or conventional web search. Students with the assistant scored higher on the tasks but lower on questions about the concepts, edge cases, and implementation details, both immediately and 48 hours later. The decline in recall over those 48 hours did not differ significantly between the groups[^bergh2026programming]. The gap was visible right away, so an instructor who asks early can still do something about it.

A fall 2026 course on agentic software engineering at the University of Texas at Austin does ask early. Students use coding agents to produce code and documentation, and the specification changes during an assignment. After they build a first version of a search engine for email, it must handle concurrent searches and recover from crashes. When homework is due, each student takes a short individual quiz on it[^witchel2026agentic].

### Scientific education

One automated system generated research ideas, wrote code, ran experiments, and drafted manuscripts. One of its three submissions passed the first round of review at an ICLR 2025 workshop with a 70% acceptance rate[^lu2026towards]. What is left to research if AI writes the papers?

Checking them, for a start. Consider a paper reporting that a new method predicts software failures more accurately than an existing one. If reports of the same incident appear in both the training and test sets, the new method may simply recognize incidents it has seen before. A survey of machine learning in science documented data leakage affecting 294 papers across 17 fields[^kapoor2023leakage].

Generating another plausible result may take minutes. Establishing how the data were collected, reconstructing a comparison, and finding out whether a result survives a change of setting can take weeks. When claims pile up faster than anyone can check them, deciding which ones deserve scrutiny becomes a significant part of research itself.

The German Science Council uses the term *intellectual sovereignty* for the ability to think independently and justify one's decisions[^wissenschaftsrat2026intellektuelle-p8]. A student who questions the split between training and test data, repeats an evaluation, and withdraws a claim in light of the result has already practiced an important part of research.

### A place of shared learning

For a student stuck on a proof late at night after work, a chatbot that will discuss the argument immediately beats waiting for office hours. The effect on the people who might otherwise have joined the discussion is harder to see. In a team-based software engineering course, Salomon et al. found that students turned to generative AI before consulting teammates, a practice the researchers linked to fewer direct exchanges within teams[^salomon2025exploration].

The teammates lose something too. Suppose two students disagree about why a test fails. In explaining why a particular sequence of events is impossible, one of them may discover that the program actually permits it. If the question goes to an assistant instead, that student may never hear it.

The four pressures meet at one point. Universities have limited influence over the economic cycle, but course design shapes how often beginners make a consequential choice, explain it to another person, and revise it after criticism. Where most grades depend on finished products, the reasoning in between can stay invisible. A student who spends a week exploring alternatives and one who accepts the first plausible suggestion from an assistant may submit equally polished work.

## Why You Should Still Build a Queue

How often graduates will perform a task at work is a poor guide to how much time they should spend learning it. With a library queue, you seldom have to think about what happens when the last element is removed. When you implement one yourself, you have to decide what the program must keep track of at that moment.

From there it is a short step to the abstraction, the property that every correct implementation must guarantee. A first-in, first-out queue preserves the order in which items enter it. If messages arrive late, that order can differ from the order in which the events occurred. A student who understands the guarantee can see why even a perfectly implemented queue may not be enough to reconstruct what happened.

Theory goes further and asks whether *any* program could reconstruct the current state from the available observations. Take two different histories that produce exactly the same observations but end in different states. That one pair rules out an entire class of proposed solutions, including ones no student or AI system has yet suggested. Arguments like this are reason enough to study a concept thoroughly, even if few graduates ever apply it directly.

The same understanding is needed when the work is delegated. An agent can examine a million message histories and propose changes to every service that handles them. Someone still has to take responsibility and decide which histories belong in the evaluation, which properties must survive the changes, and what would justify stopping the work. Checking a handful of plausible outputs says little about a rare sequence of events that could affect many users at once.

Someone who knows what a queue guarantees can specify a property to check across many histories, construct an independent test, and recognize a class of errors that even a successful test leaves open. When several agents carry the same mistaken assumption into separate parts of a system, their results can agree with one another and still be wrong.

All of this can also be learned at work or in an open-source community. A university brings it together deliberately. Students get to pursue a failed approach longer than a client would reasonably pay for, and they meet researchers who treat the assumptions of a familiar model as an open question.

## Problem-Based Learning With AI in the Room

A student can delegate a week's homework to an AI system and still sit a demanding final exam in person. The exam may reveal exactly what the student has failed to learn, but by then the opportunity to practice with feedback has largely passed. Problem-based learning (PBL) is one way to find out earlier.

In the classic version, a small group gets an authentic problem before studying much of the material needed to solve it. Students first try to explain what they have observed. Where their explanations fail or conflict, they identify questions, study them individually, and bring what they have learned back to the group. A tutor guides the discussion and helps the group judge whether its account now holds together[^gijbels2005effects]. Early in the degree, the cycles can be short. Later, semester-long projects give students time to live with the consequences of an initial choice[^kolmos2014problem].

Two overlapping meta-analyses found little average difference on tests of concepts. One saw the clearest advantage for PBL in understanding principles, with considerable uncertainty[^gijbels2005effects], the other in applying knowledge, though almost none in engineering and science[^walker2009problem]. Most studies were medical, so the question remains open for computing. Beginners who get too little guidance can be overwhelmed[^kirschner2006why], so PBL needs structured routines and a tutor who intervenes when necessary[^schmidt2007problem].

A capable agent can do the whole exercise, of course. It identifies the cause of a problem, proposes a fix, tests it, and writes a convincing reflection on its own limitations. The group submits an exemplary report without any member having weighed the alternatives. So the tutor brings a new observation to the next meeting. Before running another analysis, each student sketches a possible explanation and identifies an observation that would distinguish it from a rival account. Even if an agent first suggested both explanations, the tutor can ask each student to defend the choice of evidence and then follow up on the answer.

It also helps to think first and ask second. A student who consults an assistant before attempting a prediction may never discover which part they would have misunderstood. Writing down a prediction gives them something specific to compare with the agent's explanation. That is a reason to reserve short periods for independent work, especially when a concept is new. In a later systems course, the team might delegate an entire simulation, provided its members can explain what they will check independently.

Exams can follow the same idea. A project with four students could end in a two-hour exam. The group spends the first hour presenting its analysis and discussing contested decisions with the examiners. Each student then has about fifteen minutes to address a question alone, such as tracing a failure through code written by a teammate, while the others listen without intervening. Aalborg University has included such an individual phase in its group exams since 2013[^dahl2015students]. Regular tutorials would remain ungraded, so that students feel free to make a guess and find out that it was wrong.

## Start Small, Then Change One Assumption

First-year problems can be short and tied to the lectures in programming, mathematics, and theoretical computer science. The bike-sharing system from the beginning is one example. Stations report how many bikes they hold, messages sometimes arrive late or twice, and a station may lose its connection altogether. The task is to find out when a dispatcher can trust the count on the screen.

The group starts without AI. A queue is an obvious first idea. A better question is whether each message reports a change in the count or the total number of bikes present. In this case it is the total, and each message also carries a station identifier and a sequence number that increases with every new report from that station. Between meetings, the students study queues, hash tables, and invariants, and may ask an AI tutor for hints as they work through small examples.

Then they build a simulation. Report 42 from one station says twelve bikes. Report 41 arrives a moment later and says two. Displaying each count in arrival order leaves the dispatcher looking at two bikes, even though the queue has behaved exactly as specified. One solution is to store the highest sequence number seen for each station and its associated count. The students can now state an invariant and test it against delayed and duplicate reports.

Another group supplies the next case, and this one has no such fix. A station lost its connection twenty minutes ago, and the program still displays five bikes. Nobody may have visited the station since, or ten people may have returned bikes. Both histories yield the same reports, so no program that sees only the reports can tell the two apart. What remains to be decided is what the display should say about the age of a count and when a dispatcher should seek confirmation.

Finally, the tutor changes one assumption. Each message now reports the change in the number of bikes since the previous report. Can the program still discard report 41 after receiving report 42? It cannot, because a missing change leaves the count wrong even when later messages have arrived. The original solution only worked because each message carried the total.

## Directing Agents

In a master's program, smaller cohorts and closer contact with research groups make more intensive formats feasible. A group of four to six students might spend a semester re-examining a published claim, such as the failure prediction method above. Before running experiments, they specify what constitutes an incident, which information would have been available at prediction time, and what result would lead them to withdraw the claim of an advantage. A careful account of why an apparent improvement disappeared should earn a high grade, because that gives students a reason to look for evidence against their own results.

Another project could have a student team direct agents that replace the bike-sharing reporting system across several cities. The agents adapt the services, convert historical records, and generate tests. They can propose changes in a test environment, while the students decide which changes proceed to a trial at selected stations. The operator sets one requirement in advance: dispatchers must be able to tell how old a count is.

This can go wrong without a single failing test. One agent adapts the message format and another generates tests for the display. Both interpret the time a message reached the server as the time the station counted the bikes. The tests pass, yet a report delayed for an hour appears current. The error surfaces only when someone compares the display with a separate record of observations during the trial. The team then has to suspend the trial, ask the agents to identify every service that relies on the same assumption, and decide how the system should represent the uncertainty where the original time was never recorded.

At the end, the group presents a recommendation to the operator. It might limit the rollout to stations that supply reliable timestamps, explain how to detect a recurrence, and specify when to revert to the old system. In an individual defense, each student identifies a decision they delegated, the evidence they obtained independently, and a finding that would change their recommendation. A well-supported decision to postpone the change should earn full credit too.

## What It Costs

Listening to students takes time. In small software courses at two US colleges, one instructor spent 20 hours of exam week examining 40 students orally[^ohmann2025multi]. The group exam described above would take a similar half hour per student for each examiner involved, before preparation and grading. Projects also compete with individual practice, and some curriculum-wide implementations of PBL produced lower knowledge scores[^dochy2003effects]. Some of the time can come from exercises that illustrate no new principle, such as implementing a third variant of a data structure. The first one still deserves its place, written without help. The cases here are constructed, and whether PBL develops better judgment in computer science than other formats is still to be tested.

## Conclusion

Why study computer science at a university when an AI system can explain a concept, implement a design, and challenge its own solution? Because it offers the opportunity to develop judgment over several years in the company of people who will question how it is exercised. A university can give students time to pursue an abstract idea, put it to work, and find out where their understanding breaks down.

Years later, students directing agents across several services have the means to change more code and examine more records than they could manage alone. Their decision to recommend a rollout still depends on recognizing what no amount of processing can tell them, and they must be able to explain that limit to the people who will act on the result.

Students therefore need time to develop independent judgment through work they could already delegate. They also need experience directing work that exceeds their individual capacity and taking responsibility for the outcome. A department can begin now with a familiar assignment and decide which choices a beginner should first attempt independently, which an advanced student could entrust to an agent, and what evidence would justify doing so. Asking students to defend those choices while a project is still open gives them a chance to act on the criticism they receive.

## References

[^indeed2026postings]: Indeed Hiring Lab, *Job Postings Index: All Occupations and Selected Technology Occupations, Germany and United States*. (2026). GitHub, hiring-lab/job_postings_tracker. Accessed: Dec. 19, 2026. [Online]. Available: <https://github.com/hiring-lab/job_postings_tracker>
[^sondergeld2026berufseinstieg]: V. Sondergeld, “Berufseinstieg: Stellenangebot sinkt, Ausbildungssystem bietet einen Anker,” *Indeed Hiring Lab Deutschland*, Sep. 2026, Accessed: Dec. 19, 2026. [Online]. Available: <https://hiringlab.indeed.com/de/blog/2026/09/23/berufseinstieg-stellenangebot-sinkt-ausbildungssystem-bietet-einen-anker/>
[^brynjolfsson2026canaries]: E. Brynjolfsson, B. Chandar, and R. Chen, “Canaries in the Coal Mine? Six Facts about the Recent Employment Effects of Artificial Intelligence,” Stanford Digital Economy Lab, Stanford, CA, Working paper, revised version, Aug. 2026. Accessed: Dec. 19, 2026. [Online]. Available: <https://digitaleconomy.stanford.edu/app/uploads/2026/08/Canaries_August2026.pdf>
[^arntz2026ki]: M. Arntz, M. Dinelli, and O. Schlenker, “KI als Jobkiller für Berufseinsteiger? Entwarnung mit Vorbehalt,” *IAB-Forum*, Oct. 2026, doi: [10.48720/IAB.FOO.20261013.01](https://doi.org/10.48720/IAB.FOO.20261013.01).
[^dsit2026cyber]: Ipsos and Perspective Economics, “Cyber security skills in the UK labour market 2026,” Department for Science, Innovation and Technology, technical report, Sep. 2026. Accessed: Dec. 19, 2026. [Online]. Available: <https://www.gov.uk/government/publications/cyber-security-skills-in-the-uk-labour-market-2026/cyber-security-skills-in-the-uk-labour-market-2026>
[^bitkom2026arbeitsmarkt]: Bitkom, “Der Arbeitsmarkt für IT-Fachkräfte: Bitkom-Studie 2026,” Bitkom e.V., Berlin, Study report, 2026. doi: [10.64022/2026-it-fachkraefte](https://doi.org/10.64022/2026-it-fachkraefte).
[^bergh2026programming]: C. Bergh, B. Tag, A. Vassar, and J. Renzella, “Your Programming Students’ Cognition with ChatGPT: Higher Performance, Lower Retention, and Reduced Ownership,” *arXiv preprint arXiv:2609.21194*, Sep. 2026, doi: [10.48550/arXiv.2609.21194](https://doi.org/10.48550/arXiv.2609.21194).
[^witchel2026agentic]: E. Witchel, “CS 378 Agentic Software Engineering,” *University of Texas at Austin, Fall 2026 course syllabus*, 2026, Accessed: Dec. 19, 2026. [Online]. Available: <https://www.cs.utexas.edu/~witchel/378AC/>
[^lu2026towards]: C. Lu *et al.*, “Towards end-to-end automation of AI research,” *Nature*, vol. 651, no. 8107, pp. 914–919, 2026, doi: [10.1038/s41586-026-10265-5](https://doi.org/10.1038/s41586-026-10265-5).
[^kapoor2023leakage]: S. Kapoor and A. Narayanan, “Leakage and the reproducibility crisis in machine-learning-based science,” *Patterns*, vol. 4, no. 9, p. 100804, 2023, doi: [10.1016/j.patter.2023.100804](https://doi.org/10.1016/j.patter.2023.100804).
[^wissenschaftsrat2026intellektuelle-p8]: Wissenschaftsrat, “Intellektuelle Souveränität: Empfehlungen für die Hochschulbildung in Zeiten von generativer KI,” Wissenschaftsrat, Köln, Drs. 3319-26, 2026, p. 8. doi: [10.57674/1evx-t906](https://doi.org/10.57674/1evx-t906).
[^salomon2025exploration]: M. Salomon, K. D. Chin, R. Holmes, T. Fritz, and G. C. Murphy, “An exploration of how generative AI affects workflow and collaboration in a software engineering course,” in *Proceedings of the 2025 ACM SIGPLAN International Symposium on SPLASH-E (SPLASH-E ’25)*, ACM, 2025, pp. 42–54. doi: [10.1145/3758317.3759680](https://doi.org/10.1145/3758317.3759680).
[^gijbels2005effects]: D. Gijbels, F. Dochy, P. Van den Bossche, and M. Segers, “Effects of Problem-Based Learning: A Meta-Analysis From the Angle of Assessment,” *Review of Educational Research*, vol. 75, no. 1, pp. 27–61, 2005, doi: [10.3102/00346543075001027](https://doi.org/10.3102/00346543075001027).
[^kolmos2014problem]: A. Kolmos and E. de Graaff, “Problem-Based and Project-Based Learning in Engineering Education: Merging Models,” in *Cambridge Handbook of Engineering Education Research*, A. Johri and B. M. Olds, Eds., Cambridge University Press, 2014, pp. 141–160. doi: [10.1017/CBO9781139013451.012](https://doi.org/10.1017/CBO9781139013451.012).
[^walker2009problem]: A. Walker and H. Leary, “A Problem Based Learning Meta Analysis: Differences Across Problem Types, Implementation Types, Disciplines, and Assessment Levels,” *Interdisciplinary Journal of Problem-Based Learning*, vol. 3, no. 1, pp. 12–43, 2009, doi: [10.7771/1541-5015.1061](https://doi.org/10.7771/1541-5015.1061).
[^kirschner2006why]: P. A. Kirschner, J. Sweller, and R. E. Clark, “Why Minimal Guidance During Instruction Does Not Work: An Analysis of the Failure of Constructivist, Discovery, Problem-Based, Experiential, and Inquiry-Based Teaching,” *Educational Psychologist*, vol. 41, no. 2, pp. 75–86, 2006, doi: [10.1207/s15326985ep4102_1](https://doi.org/10.1207/s15326985ep4102_1).
[^schmidt2007problem]: H. G. Schmidt, S. M. M. Loyens, T. van Gog, and F. Paas, “Problem-Based Learning is Compatible with Human Cognitive Architecture: Commentary on Kirschner, Sweller, and Clark (2006),” *Educational Psychologist*, vol. 42, no. 2, pp. 91–97, 2007, doi: [10.1080/00461520701263350](https://doi.org/10.1080/00461520701263350).
[^dahl2015students]: B. Dahl and A. Kolmos, “Students’ attitudes towards group-based project exams in two engineering programmes,” *Journal of Problem Based Learning in Higher Education*, vol. 3, no. 2, pp. 62–79, 2015, doi: [10.5278/ojs.jpblhe.v0i0.1108](https://doi.org/10.5278/ojs.jpblhe.v0i0.1108).
[^ohmann2025multi]: P. Ohmann and E. Novak, “A Multi-Institutional Assessment of Oral Exams in Software Courses,” in *Proceedings of the 56th ACM Technical Symposium on Computer Science Education V. 1*, ACM, 2025, pp. 882–888. doi: [10.1145/3641554.3701848](https://doi.org/10.1145/3641554.3701848).
[^dochy2003effects]: F. Dochy, M. Segers, P. Van den Bossche, and D. Gijbels, “Effects of problem-based learning: a meta-analysis,” *Learning and Instruction*, vol. 13, no. 5, pp. 533–568, 2003, doi: [10.1016/S0959-4752(02)00025-7](https://doi.org/10.1016/S0959-4752(02)00025-7).
