import ResumeRow from "./ResumeRow";

const WorkExperience = () => {
    const experiences = [
        {
            period: '2026/06 - 2026/08',
            logo: 'grinnell.png',
            company: 'Grinnell College',
            position: 'Researcher',
            location: 'Grinnell, IA',
            description: (
                <>
                    Research on Decision Procedure for Probabilistic Kleene Algebra with Angelic Nondeterminism with <a href="https://shawnong60.github.io/index.html" target="_blank" rel="noopener noreferrer">Prof. Shawn Ong</a>
                </>
            ),
        },
        {
            period: '2025/06 - 2025/08',
            logo: 'caltech.png',
            company: 'Mathematics Research',
            position: 'Researcher',
            location: '',
            description: (
                <>
                    Researched <b>generative machine learning models</b> for <b>data assimilation</b> under the mentorship of Dr. Ricardo Baptista (Caltech) and Prof. Giulio Trigila (Baruch College, CUNY). Developed algorithms to sample from complex probability distributions using <b>optimal transport</b> techniques.
                </>
            ),
        },
        {
            period: '2024/06 - 2024/08 (3mo)',
            logo: 'btg.png',
            company: 'BTG Pactual',
            position: 'Full Stack Intern',
            location: 'Sao Paulo, Brazil',
            description: (
                <>
                    Played a part in developing an intranet payment portal used by <b>50+ internal users</b> to process <b>$1B+</b> in contracts and payments between the bank and other service providers. I was in charge of developing the <b>delegate payment</b> functionality, which included modifying the <b>database</b>, creating and testing <b>APIs</b> in <b>.NET</b>, developing the front-end in <b>React</b>, deploying <b>CI/CD pipelines</b>, and managing <b>homologation</b> with the client.
                </>
            ),
        }
    ];

    return (
        <section id="work-experience" className="portfolio-section">
            <h2>Work experience</h2>
            {experiences.map(({ period, company, position, location, description, logo }) => (
                <ResumeRow key={period} period={period} logo={logo} title={company} role={position} detail={location}>
                    {description}
                </ResumeRow>
            ))}
        </section>
    );
};

export default WorkExperience;
