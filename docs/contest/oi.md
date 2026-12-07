author: Ir1d, Planet6174, abc1763613206, StudyingFather, cjsoft, Marcythm, luoguyuntianming, ChungZH, Xeonacid, YZircon, i-Yirannn, H-J-Granger, NachtgeistW, YuzhenQin, Andycode3759, HHH2309, shigengxin123456, Re-Ori, hcx1204, HeliumOI

## Competition Overview

**Olympiad in Informatics** (OI) is a discipline-based competition widely held among middle and high school students, similar in nature to physics or mathematics competitions. OI tests a contestant's ability to solve practical problems by applying algorithms, data structures, and mathematical knowledge through computer programming.

There are numerous OI competitions; in China alone, these include:

-   National Olympiad in Informatics in Provinces (NOIP)
-   National Olympiad in Informatics (NOI)
-   National Olympiad in Informatics Winter Camp (WC)
-   China Team Selection Competition (CTSC)

International OI competitions include:

-   International Olympiad in Informatics (IOI)
-   USA Computing Olympiad (USACO)
-   Japanese Olympiad in Informatics (JOI)
-   Asia-Pacific Informatics Olympiad (APIO)

    ……

For most contestants, the new season begins every September with the first round of CSP-J/S.

In China, the only programming language permitted in OI competitions is C++ (C and Pascal were once supported, but support for them has been discontinued). Different competitions have specific regulations regarding the C++ standard allowed. Exam problems generally involve algorithms or data structures, and the formats include traditional problems (the most common type, requiring input from and output to files) and non-traditional problems (answer-submission problems, interactive problems, code-completion problems, etc.).

## Competition Formats

### OI Format

Contestants have only one submission opportunity. Results are not visible during the contest, and scoring is announced after the contest concludes. Each problem consists of multiple test cases, and scores are awarded based on the number of test cases passed; partial credit may be available for each test case, allowing contestants to earn points even if only part of the data is passed.

???+ note "selfEval Tool"
    Nowadays, some NOI series competitions provide the `selfEval` tool. `selfEval` is built into the customized NOI Linux distribution used for national competitions. Since its official announcement and implementation at NOI 2023, `selfEval` has been used in subsequent NOI national competitions, APIO (China region), and the NOI Winter Camp. Contestants can use `selfEval` to test their programs against a set of test data (known as pre-test data) and receive feedback. There is a specified limit on the number of self-tests allowed per contest (the limit was 50 for NOI 2024 and 30 for NOI 2025), and the pre-test data is invisible to the contestants. Because pre-test data differs from the official test data, self-test results are for debugging purposes only and cannot be considered official scores. When a contestant performs multiple pre-tests on the same problem, the pre-test data used remains the same.

The second round of CSP-J/S, NOIP, provincial selection, and NOI all follow the OI format.

### IOI Format

Contestants have multiple submission opportunities during the contest. The system evaluates submissions in real-time and returns results; there is no penalty for incorrect submissions. Each problem consists of multiple test cases, and scores are awarded based on the number of test cases passed.

APIO and IOI follow the IOI format. Domestic competitions in China are also gradually shifting toward the IOI format.

### Codeforces (CF) Format

[Codeforces](https://codeforces.com) is an online judge system that hosts regular competitions.

A key feature of its contests is that only a subset of data (Pretests) is tested during the contest, while the full results for all test cases are returned after the contest ends (System Tests). Multiple submissions are allowed during the contest, and "hacking" other contestants' code is permitted (in this context, "hacking" means submitting a test case that causes another contestant's code to produce an incorrect answer). To perform a hack, a contestant must lock their code (in other words, they cannot resubmit that problem during the contest). Copying a contestant's program to a local machine for testing is not allowed during a hack, and source code is converted into images.

Codeforces also offers another format called Extended ICPC (or ICPC+). In this format, all data is tested during the contest, but there is a 12-hour "all-network" hacking period after the contest ends. During this period, copying contestant programs to a local machine for testing is permitted.

## Major Competitions

### CSP-J/S

**CSP-J/S** (Certified Software Professional Junior/Senior) is a non-professional software capability certification test established by the CCF after the cancellation of NOIP in 2019. Before 2025, it was open to all ages, but [it was later restricted to those over 12 years old](https://www.noi.cn/xw/2025-02-13/837984.shtml).

CSP-J/S is divided into two groups: Junior (CSP-J) and Senior (CSP-S). The schedule consists of two rounds: the first round (usually in September each year) and the second round (usually in October). The first round is a written exam testing computer theory, operational knowledge, and basic algorithms and mathematics. The second round is a practical exam on a computer. Both the Junior and Senior groups consist of 4 problems. The Junior group exam lasts 3.5 hours, and the Senior group lasts 4 hours (except for CSP-S 2019, which used the old NOIP Senior group format, spanning two days with 3 problems per day, 3.5 hours each). The first round is open to all students over 12 years old, and those who achieve high scores after ranking are eligible to participate in the second round.

Registration for the first and second rounds, as well as filing appeals for problems, requires payment of fees to the CCF.

Both rounds provide certification ratings (first, second, or third class) based on rankings within each province.

### NOIP

**NOIP** (National Olympiad in Informatics in Provinces) is an informatics competition organized by the People's Republic of China for middle and high school students in China (including Hong Kong and Macau).

Old format (2018 and earlier): NOIP was divided into a Junior group and a Senior group based on the target participants (the Junior group was piloted in Shanghai in 2018). It was divided into two stages: the preliminary round and the final round. The preliminary round tested basic computer knowledge and algorithmic foundations, while the final round was a practical exam. It was generally held on the second weekend of November. On Saturday morning, the Senior group first round took place (8:30-12:00, 3.5 hours, 3 problems), followed by the Junior group in the afternoon (14:30-18:00, 3.5 hours, 4 problems). On Sunday morning, the Senior group second round took place (8:30-12:00, 3.5 hours, 3 problems). The same exam paper was used nationwide, but the award rules were determined uniformly by the CCF (China Computer Federation) based on provincial conditions and announced on the [NOI official website](http://www.noi.cn) after the contest. The first-prize cutoff scores varied slightly by province.

NOIP was [suspended by the CCF](http://www.noi.cn/xw/2019-08-16/715365.shtml) on August 16, 2019, and [announced to be resumed](http://www.noi.cn/xw/2020-01-21/715520.shtml) on January 21, 2020. The NOIP format since 2020 differs from the past as follows:

-   The preliminary round was cancelled and replaced by the first round of CSP-J/S.
-   The Junior group was cancelled and replaced by CSP-J; since then, NOIP has only one group, aimed at contestants at the Senior group level.
-   The schedule was reduced from two days totaling 6 problems (3.5 hours each day) to one day with 4 problems totaling 4.5 hours.
-   Contestants must achieve a certain ranking in the second round of CSP-S to qualify for NOIP; the specific quotas vary by province. Provincial qualification for NOIP depends on the number of participants and performance in the previous season.

Registration for NOIP and filing problem appeals do not require additional fees.

NOIP awards are ranked by province. As of 2019, contestants who won a first prize in the Senior group in most universities could qualify for independent recruitment.

> In January 2020, the Ministry of Education of the People's Republic of China issued the [Opinion on Carrying out Pilot Work for Basic Discipline Enrollment Reform in Some Universities](http://www.moe.gov.cn/srcsite/A15/moe_776/s3258/202001/t20200115_415589.html). The opinion stated that starting from 2020, independent recruitment by universities would no longer be organized, and a pilot program for basic discipline enrollment reform (the "Strong Foundation Plan") would be carried out in some "Double First-Class" universities.

### Provincial Team Selection

**Provincial Team Selection** (referred to as "Provincial Selection") is used to select the representative team from each province for the national competition, usually held between January and April each year. The schedule generally spans two days, with 3 problems per day for 4.5 hours.

Provincial selection problems are determined by each province, though the current trend is for many provinces to choose joint problem-setting.

The quotas for each provincial team are determined by complex formulas, generally related to previous performance and the number of participants. Generally, NOIP scores must account for a certain proportion of the provincial selection metrics. According to the rules, middle school students can only be selected as Class E contestants and cannot participate in Class A or B selection. There are 5 Class A contestants ([at least 1 female](https://www.noi.cn/xw/2024-08-26/829152.shtml)), and other contestants enter the Class B team based on given quotas and scores. A school's quota for NOI cannot exceed one-third of the total Class A and B quotas for that province (rounded), and the highest-scoring female contestant selected for the Class A team does not count toward this ratio (referred to as the 1/3 limit or 1/3 elimination; see the [official CCF explanation](https://www.noi.cn/xw/2022-12-14/781364.shtml) for details).

Since 2020, NOI provincial team selection has been uniformly set and evaluated by the CCF. Provinces capable of setting their own problems may do so, but the selection method must be approved by the CCF. Since 2024, NOI provincial team selection has returned to provincial autonomy in problem-setting; provinces with the need may organize joint exams or use test papers from other provinces, but the specific plan must be approved by the CCF.

### NOI

**NOI** (National Olympiad in Informatics) is the highest-level competition for provincial teams in China, including those from Hong Kong and Macau.

NOI is generally held in July. Participants are divided into official contestants and summer camp contestants. Official contestants are further divided into three categories: A and B are official provincial team members, while C are invited contestants. Categories A and B correspond to the provincial team members (with category A receiving a 5-point bonus in score calculation); category C is nominally a quota awarded to schools for their outstanding contributions to the CCF. Summer camp contestants are divided into categories D and E, corresponding to high school and junior high school students participating as unofficial contestants, respectively. If summer camp contestants exceed the score threshold, they only receive a certificate of achievement rather than a medal (the value of the achievement is considered lower for the same score). The top 50 official contestants form the National Training Team and earn the qualification for direct admission to universities.

On the international stage, to distinguish it from other competitions also called NOI, it is sometimes referred to as CNOI.

### CTT

**CTT** (China Team Training) is a training and selection event held every winter for the IOI National Training Team, consisting of 3-4 tests. In addition to the National Training Team, some contestants who achieved excellent results in that year's NOI may also participate under the name of "Elite Training."

CTT, along with other processes such as regular assignments, constitutes the first stage of the national team selection. Since 2021, the top 30 contestants in the first stage become national candidate team members and enter the second stage of selection (WC).

### WC

**WC** (Winter Camp, officially the National Olympiad in Informatics Winter Camp) is an event held every winter at the location of that year's NOI. Although the event is primarily for training the National Training Team and selecting the national team, contestants who achieved good results in the previous year's NOIP and CSP-S second round may also participate as unofficial campers.

The content of WC includes several days of training and testing. The test scores are aggregated with scores from previous stages to calculate the comprehensive ranking of the National Training Team members. Before 2020, there was only one test, and the test problems for the National Training Team and unofficial campers were the same. The top 15 contestants in the comprehensive ranking of the National Training Team became national candidate team members and participated in the final stage of selection (CTS, etc.). Since 2021, as the national team selection function of CTS was merged into WC, the tests for national candidate team members became two, while the test for unofficial campers remained one, with some overlap between the problems for unofficial campers and those for candidate team members. The top 6 contestants in the comprehensive ranking of the candidate team enter the final interview, where 4 official contestants and 2 substitute contestants are selected to participate in that year's IOI.

### APIO

**APIO** (Asia-Pacific Informatics Olympiad) is an informatics competition for secondary school students in the Asia-Pacific region. The CCF hosts a mirror competition for the Chinese division every year in early May. Training activities are held around the competition date.

APIO participants are divided into category A and category B. The top six contestants (including ties) in category A are eligible for international awards, while category B contestants are only eligible for awards in the Chinese division.

### CTS

**CTS** (formerly CTSC, China Team Selection Competition) was used to select the national team (6 people) from the national candidate team (15 people) to prepare for that year's summer IOI, consisting of 4 official contestants and 2 substitute contestants. Like WC, contestants who achieved good results in the previous year's NOIP could also participate (without participating in the selection).

Both APIO and CTS require registration by province, and the participants are generally determined by sorting the NOIP scores (the two events are usually very close in time).

The 2020 CTS was cancelled due to the pandemic, and that year's National Training Team was selected through NOI. Since 2021, the selection process of CTS has been replaced by WC.

### IOI

**IOI** (International Olympiad in Informatics) is an annual informatics competition for secondary school students worldwide. Each country has four participants, and the competition is generally broadcast live. In the IOI format, each problem has Subtasks, and each subtask corresponds to a certain score.

### Academic Camps

#### Peking University (PKU)

-   Peking University Informatics Winter Experience Camp (PKUWC): Held around the winter camp.
-   Peking University Informatics Experience Camp (PKUSC): Generally held on campus in June. Since the competition takes place in the school's computer lab, the environment is Windows, and the competition system is OpenJudge.
-   Peking University Summer School for Middle School Students (Informatics): Held during the summer vacation, aimed at science students in their second year of high school.

#### Tsinghua University (THU)

-   Department of Computer Science "University-Middle School Bridge" Winter Seminar and Teaching Activity: Equivalent to an informatics winter camp, sometimes abbreviated as THUWC. It generally lasts for two days, with the morning dedicated to competition (the first day is a standard OI competition, and the second day is a "Project" competition unique to Tsinghua) and the afternoon dedicated to course training.

## OI Competitions in Other Countries and Regions

### USA: USACO

Official website: <http://www.usaco.org/>

USACO is perhaps the most familiar foreign OI competition for domestic contestants (and possibly the one with the most Chinese editorials).

Every year from winter to early spring, USACO holds a monthly online contest. Each contest lasts 3-5 hours.

According to the official website, USACO competitions are divided into these 4 difficulty levels (there were 3 levels before the 2015-2016 academic year):

-   Bronze: Suitable for programming beginners, especially those who have only learned the most basic algorithms (e.g., sorting, binary search).
-   Silver: Suitable for students who have started learning basic algorithmic techniques (e.g., recursion, search, greedy algorithms) and basic data structures.
-   Gold: Students will encounter more complex algorithms (e.g., shortest path, DP) and more advanced data structures.
-   Platinum: Suitable for contestants with solid algorithm design skills; the Platinum division helps them challenge themselves with complex and more open-ended problems.

In China, the OJ platform with the most complete set of USACO problems is Luogu.

### Poland: POI

Official website: <https://oi.edu.pl/>

Official submission site: <https://szkopul.edu.pl/p/default/problemset/>

POI is the foreign OI competition most frequently practiced by provincial selection contestants.

According to the description on the [POI official website](https://oi.edu.pl/l/42/), the process of POI is as follows:

-   Round 1: Six problems (five problems up to the 31st edition), online contest.
-   Round 2: Includes one practice round and two official rounds, with one problem in the practice round and two problems in each official round.
-   Round 3: Includes one practice round and two official rounds, with one problem in the practice round and three problems in each official round.

In some years, a competition called ONTAK was held, officially named the POI Training Camp, which is the equivalent of the domestic National Training Team training (CTT).

In addition, Poland also holds an open competition called PA, which roughly translates to "Algorithm Battle." Its official website is: <https://potyczki.mimuw.edu.pl/>.

Currently, among domestic OJs, the one with the most complete set of POI problems is BZOJ.

### Croatia: COCI

Official website (English): <http://www.hsin.hr/coci/>

Official website (Croatian): <http://www.hsin.hr/honi/>

A competition with a wide range of difficulty, roughly from "Introductory" to "Provincial Selection" level.

In the past, all COCI problems provided problem statements, test data, editorials, and reference solutions. Since the end of 2017, COCI's editorials and reference solutions stopped being updated. They resumed updates in the 2019-2020 season.

Luogu, BZOJ, and LibreOJ all have a small number of COCI problems.

### Japan: JOI

Official website: <https://www.ioi-jp.org/>

JOI (Japanese Olympiad in Informatics) provides problem statements, test data, editorials, and reference solutions for all problems. The JOI Finals and Spring Camps of the last two years provided English problem statements, but no English editorials. The JOI Open contests of previous years have provided English versions of problem statements and editorials.

JOI process:

-   Qualifying Round (Yosen)
-   Final Round (Honsen / JOI Final)
-   Spring Training Camp (JOI Spring Camp / JOISC)
-   Open Contest (JOI Open Contest)

The qualifying round is less difficult. Since the 2019/2020 season, the qualifying round has been divided into multiple rounds. The difficulty of the JOI Final ranges from "Advanced -" to "Advanced +". The difficulty of JOISC and JOI Open problems ranges from "Advanced" to "NOI -".

The vast majority of JOI problems can be submitted on [AtCoder](https://atcoder.jp/). You can find more JOI problems (with Japanese statements) on the JOI official website or AtCoder.

Currently, LibreOJ and BZOJ have JOI Final, JOISC, and JOI Open problems from recent years.

### Russia: ROI

Official website: <http://neerc.ifmo.ru/school/archive/index.html>

Online submission site: <https://contest.yandex.ru/roiarchive/> and Codeforces (partially).

ROI (Russian Olympiad in Informatics) is Russia's informatics competition.

Process:

-   Municipal Stage (Муниципальный этап)
-   Regional Stage (Региональный этап)
-   Final Stage (Заключительный этап)

Currently, LibreOJ has translations of ROI final problems from recent years.

In addition, other large-scale competitions for middle school students in Russia include:

-   Informatics Online Olympiad (Russian: Интернет-олимпиады по информатике)
    -   Official website: <http://neerc.ifmo.ru/school/io/index.html>
    -   This competition is organized by ROI problem setters.
-   All-Russian Team Olympiad for School Students (Russian: Всероссийской командной олимпиады школьников)
    -   Official website: <http://neerc.ifmo.ru/school/russia-team/index.html>
    -   The qualifying round for this competition, the Moscow Team Olympiad, can be submitted on Codeforces.
-   Innopolis Open
    -   Official website: <https://olymp.innopolis.ru/en/ooui/information/>
-   Open Olympiad in Programming for School Students (Russian: Открытая олимпиада школьников по программированию)
    -   Official website: <https://olympiads.ru/zaoch/>
    -   The official website states that this competition is equivalent to ROI.

### Canada: CCC & CCO

Information and past problems for the CCC (Canadian Computing Competition) and CCO (Canadian Computing Olympiad) can be found on their [official website](https://cemc.math.uwaterloo.ca/contests/past_contests.html#ccc).

You can submit solutions for [CCC](https://dmoj.ca/problems/?category=4) and [CCO](https://dmoj.ca/problems/?category=24) on DMOJ, which also hosts editorials for CCC problems.

The difficulty of CCC Junior/Senior is comparable to the NOIP Popularization/Improvement groups. To win a gold medal in CCO, one likely needs the skill level of an NOI silver medalist.

### Singapore: NOI SG

Official website: <https://noisg.comp.nus.edu.sg/noi/>

The full name is Singapore National Olympiad in Informatics, also referred to as NOI within Singapore when the context is clear. The competition format consists of an Online Qualification Contest and a Final Contest. The qualification contest is organized by school; participants compete at their own schools and submit solutions remotely via the internet. Qualification scores are ranked within each school, and the top 5 non-zero-scoring participants are eligible to represent their school in the national final.

Currently, domestic OJs have limited collections of NOI SG problems. You can find past problem statements, test data, and official reference solutions on their [official GitHub account](https://github.com/noisg).

### Taiwan: Informatics Olympiad

In Taiwan, the "informatics" in OI is translated as "Zixun" rather than "Xinxi" commonly used in mainland China.

For students in Taiwan to participate in the IOI, they must go through the following rounds:

-   Regional Informatics Olympiad
-   National Informatics Olympiad
-   Training Camp (TOI)

### Other Countries

-   Australia: AIO: <https://orac.amt.edu.au/hub/aio/>
    -   Difficulty is similar to NOI.
-   United Kingdom: British Informatics Olympiad: <https://www.olympiad.org.uk/>
    -   Difficulty is relatively low.
-   Czech Republic: Matematická olympiáda–kategorie P: <http://mo.mff.cuni.cz/p/archiv.html>
-   Romania: Olimpiada Nationala de Informatica: <http://olimpiada.info/>
    -   Problem statements, test data, and editorials can be found under the tab labeled "Subiecte".

## Other International OI Competitions

### BalticOI

**BalticOI** is aimed at countries surrounding the Baltic Sea. The 2018 BalticOI included 9 participating countries, such as Lithuania, Poland, Estonia, and Finland. The problems are highly difficult.

Except for 2017, BalticOI has made its problem statements, test data, and editorials public every year. There is no fixed official website for BalticOI; the host for each year creates a new one. See this [post](https://loj.ac/article/416) for links to past websites.

Currently, LibreOJ hosts nearly ten years of BalticOI problems.

### BalkanOI

**BalkanOI** is aimed at countries in the Balkan region. The 2018 BalkanOI included 12 participating countries, such as Romania, Greece, Bulgaria, and Serbia. The problems are highly difficult.

BalkanOI has only made problem statements, test data, and editorials public for certain years. See this [post](https://loj.ac/article/416) for links to websites.

### CEOI

The participating countries for CEOI 2018 overlapped with the two competitions above, including Poland, Romania, Georgia, Croatia, and others. The problems are highly difficult.

CEOI makes problem statements, test data, and editorials public every year. See this [post](https://loj.ac/article/416) for links to websites.

### eJOI

**eJOI** stands for European Junior Olympiad in Informatics. Participating countries include Russia, Armenia, Bulgaria, Poland, and others. The problems are quite difficult.

eJOI makes problem statements, test data, and editorials public every year. See this [post](https://loj.ac/article/416) for links to websites.

### ISIJ

**ISIJ** (International School in Informatics "Junior") is an informatics training and competition event for junior high school students. The program includes a summer cup and subsequent training; [announcements on the competition platform](https://contest.yandex.com/ISIJ/) indicate that online training for 2024—2025 was scheduled following the 2024 cup. [Records of ISIJ 2023](https://www.ccf.org.cn/Media_list/noi/2023-07-10/794002.shtml) show that the event included warm-up training, a math contest, a coding contest, a marathon, and a team contest, with different difficulty levels.

The China Computer Federation (CCF) accepted applications from junior high students meeting age and performance requirements in 2023: schools submitted materials to provincial NOI commissioners, who then aggregated and verified them before reporting to the NOI Competition Office. [The selection for that year](https://www.noi.cn/xw/2023-06-01/792053.shtml) was primarily based on the performance in the junior high student experience provincial selection test, selecting 12 national team members; an additional 30 representatives were selected based on provincial quotas, host institution rewards, and age requirements. Specific eligibility criteria can be found in [CCF's 2023 application notice](https://www.noi.cn/xw/2023-04-25/790883.shtml).

ISIJ 2023 had 252 participants and 80 coaches from 13 countries and regions, including 42 participants from the Chinese team. The selection methods, participant numbers, and online format mentioned above reflect the 2023 situation; details for other years should be based on that year's specific announcements.

### NOI

???+ warning "Warning"
    This does not refer to the "National Olympiad in Informatics" (China).

**NOI** stands for Nordic Olympiads in Informatics.

Official website: <http://nordic.progolymp.se>

This competition, which began only in the last two years, is aimed at Nordic countries.

## References

-   [ICPC/CCPC Competitions and Formats](./icpc.md)
-   ["Translation Group" Links to some continental-level OI competitions](https://loj.ac/article/416)
