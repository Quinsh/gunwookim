import ResumeRow from "./ResumeRow";

const Education = () => {
    const education = [
        {
            period: '2026 - 2028',
            logo: 'columbia.png',
            school: (
                <a href="https://www.engineering.columbia.edu/" target="_blank" rel="noopener noreferrer">
                    Columbia University
                </a>
            ),
            degree: 'B.S. Operations Research',
            gpa: '',
            description: (
                <>
                    Operations Research and Financial Engineering at Columbia SEAS.
                </>
            ),
        },
        {
            period: '2023 - 2026',
            logo: 'grinnell.png',
            school: (
                <a href="https://www.grinnell.edu/" target="_blank" rel="noopener noreferrer">
                    Grinnell College
                </a>
            ),
            degree: 'B.A. Mathematics',
            gpa: 'GPA: 3.90/4.00',
            description: (
                <>
                    <b>Relevant Coursework</b><br/> <br/>
                    <u>Math:</u> 316 Real Analysis, 335 Probability I, 336 Probability II, 321 Abstract Algebra, 220 Differential Equations, 218 Number Theory, 215 Linear Algebra, 133 Multivariable Calculus
                    <br/> <br/>
                    <u>CS:</u> 341 Automata Theory, 213 Operating Systems, 301 Algorithms, 207 OOP w/ Java, 151 Functional Programming
                </>
            ),
        },
        {
            period: '~ 2023',
            logo: 'koreauniv.png',
            school: 'Korea University',
            degree: 'B.S. Computer Science',
            gpa: 'GPA: 4.00/4.00',
            description: '23학번 컴과. Dropped out.',
        }
    ];

    return (
        <section id="education" className="portfolio-section">
            <h2>Education</h2>
            {education.map(({ period, school, degree, gpa, description, logo }) => (
                <ResumeRow key={period} period={period} logo={logo} title={school} role={degree} detail={gpa}>
                    {description}
                </ResumeRow>
            ))}
        </section>
    );
};

export default Education;
