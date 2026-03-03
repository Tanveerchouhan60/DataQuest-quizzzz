// ==========================================
//  DataQuest — Question Bank
//  20 Questions | 4 Categories | 5 Each
// ==========================================

var quizCategories = [
    {
        id: "python",
        name: "Python Programming",
        icon: "🐍",
        description: "Test your Python basics — variables, loops, functions & more"
    },
    {
        id: "statistics",
        name: "Statistics & Probability",
        icon: "📊",
        description: "Mean, median, distributions and probability concepts"
    },
    {
        id: "datascience",
        name: "Data Science Fundamentals",
        icon: "🧠",
        description: "ML basics, data cleaning, visualization & workflows"
    },
    {
        id: "mathematics",
        name: "Mathematics",
        icon: "🔢",
        description: "Linear algebra, calculus & math foundations for DS"
    }
];

var quizQuestions = {
    // Python Programming
    python: [
        {
            question: "Which of the following is the correct way to create a list in Python?",
            options: ["list = (1, 2, 3)", "list = [1, 2, 3]", "list = {1, 2, 3}", "list = <1, 2, 3>"],
            correct: 1,
            explanation: "Lists in Python are created using square brackets []."
        },
        {
            question: "What is the output of: print(type(3.14))?",
            options: ["<class 'int'>", "<class 'str'>", "<class 'float'>", "<class 'double'>"],
            correct: 2,
            explanation: "3.14 is a decimal number, so Python classifies it as a float."
        },
        {
            question: "Which keyword is used to define a function in Python?",
            options: ["function", "func", "def", "define"],
            correct: 2,
            explanation: "The 'def' keyword is used to define functions in Python."
        },
        {
            question: "What does the len() function return when applied to a string 'Hello'?",
            options: ["4", "5", "6", "Error"],
            correct: 1,
            explanation: "'Hello' has 5 characters, so len('Hello') returns 5."
        },
        {
            question: "Which of the following is used for single-line comments in Python?",
            options: ["//", "/* */", "#", "<!-- -->"],
            correct: 2,
            explanation: "The hash symbol (#) is used for single-line comments in Python."
        }
    ],

    // Statistics & Probability
    statistics: [
        {
            question: "What is the mean of the numbers: 2, 4, 6, 8, 10?",
            options: ["5", "6", "7", "8"],
            correct: 1,
            explanation: "Mean = (2+4+6+8+10) / 5 = 30 / 5 = 6."
        },
        {
            question: "The median of 3, 7, 1, 9, 5 is:",
            options: ["3", "5", "7", "9"],
            correct: 1,
            explanation: "Sorted: 1, 3, 5, 7, 9. The middle value is 5."
        },
        {
            question: "What does standard deviation measure?",
            options: [
                "The central tendency of data",
                "The spread or dispersion of data",
                "The most frequent value",
                "The range of data"
            ],
            correct: 1,
            explanation: "Standard deviation quantifies how spread out the data values are from the mean."
        },
        {
            question: "If a fair coin is tossed, what is the probability of getting heads?",
            options: ["0.25", "0.5", "0.75", "1"],
            correct: 1,
            explanation: "A fair coin has two equally likely outcomes, so P(heads) = 1/2 = 0.5."
        },
        {
            question: "Which of the following is NOT a measure of central tendency?",
            options: ["Mean", "Median", "Mode", "Variance"],
            correct: 3,
            explanation: "Variance measures data spread, not central tendency."
        }
    ],

    // Data Science Fundamentals
    datascience: [
        {
            question: "Which Python library is primarily used for data manipulation and analysis?",
            options: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
            correct: 1,
            explanation: "Pandas provides DataFrames and tools for data manipulation and analysis."
        },
        {
            question: "What does 'EDA' stand for in Data Science?",
            options: [
                "Exploratory Data Analysis",
                "Extended Data Architecture",
                "Estimated Data Accuracy",
                "Efficient Data Algorithm"
            ],
            correct: 0,
            explanation: "EDA = Exploratory Data Analysis, the initial step of understanding your data."
        },
        {
            question: "Which type of machine learning uses labeled data for training?",
            options: ["Unsupervised Learning", "Reinforcement Learning", "Supervised Learning", "Transfer Learning"],
            correct: 2,
            explanation: "Supervised Learning uses labeled input-output pairs for training models."
        },
        {
            question: "What is the purpose of data cleaning?",
            options: [
                "To visualize data",
                "To remove errors, duplicates, and handle missing values",
                "To build machine learning models",
                "To collect more data"
            ],
            correct: 1,
            explanation: "Data cleaning involves fixing or removing incorrect, corrupted, or incomplete data."
        },
        {
            question: "Which chart is best suited for showing the distribution of a single numerical variable?",
            options: ["Pie chart", "Bar chart", "Histogram", "Line chart"],
            correct: 2,
            explanation: "Histograms display the frequency distribution of a single numerical variable."
        }
    ],

    // Mathematics
    mathematics: [
        {
            question: "What is the derivative of x² with respect to x?",
            options: ["x", "2x", "x²", "2"],
            correct: 1,
            explanation: "Using the power rule: d/dx(x²) = 2x."
        },
        {
            question: "A matrix with the same number of rows and columns is called:",
            options: ["Rectangular matrix", "Square matrix", "Diagonal matrix", "Identity matrix"],
            correct: 1,
            explanation: "A matrix with equal rows and columns (n × n) is called a square matrix."
        },
        {
            question: "What is the value of log₁₀(1000)?",
            options: ["2", "3", "4", "10"],
            correct: 1,
            explanation: "log₁₀(1000) = log₁₀(10³) = 3."
        },
        {
            question: "The dot product of vectors [1, 2, 3] and [4, 5, 6] is:",
            options: ["30", "32", "34", "36"],
            correct: 1,
            explanation: "Dot product = (1×4) + (2×5) + (3×6) = 4 + 10 + 18 = 32."
        },
        {
            question: "What is the integral of 2x dx?",
            options: ["x²", "x² + C", "2x² + C", "x + C"],
            correct: 1,
            explanation: "∫2x dx = x² + C, where C is the constant of integration."
        }
    ]
};
