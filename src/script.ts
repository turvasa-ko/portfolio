
// ----------------
//  Scroll padding
// ----------------

// Sets the padding value
const header = document.querySelector("header");
function setScrollPadding() {
    const headerHeight = header!.offsetHeight;
    document.documentElement.style.setProperty(
        '--header-height',
        `calc(${headerHeight}px + 10px)`
    );
}

// Change the padding value
window.addEventListener("load", setScrollPadding);
window.addEventListener("resize", setScrollPadding);



// ---------------
//  Skill section
// ---------------


const SkillLevel = {
    1: "Fluent",
    2: "Advanced",
    3: "Proficient",
    4: "Fundamentals",
    5: "Basics"
};

const Skills = {
    PROGRAMMING_LANGUAGES: [
        {name: "Python", level: SkillLevel[2]},
        {name: "Java", level: SkillLevel[2]},
        {name: "Rust", level: SkillLevel[2]},
        {name: "C", level: SkillLevel[4]},
        {name: "C++", level: SkillLevel[3]},
        {name: "Kotlin", level: SkillLevel[2]},
        {name: "JavaScript", level: SkillLevel[4]},
        {name: "TypeScript", level: SkillLevel[3]},
        {name: "HTML", level: SkillLevel[3]}
    ],
    LANGUAGES: [
        {name: "Finnish", level: SkillLevel[1]},
        {name: "English", level: SkillLevel[3]},
        {name: "Swedish", level: SkillLevel[4]},
        {name: "Arabic", level: SkillLevel[5]},
        {name: "Turkish", level: SkillLevel[5]},
        {name: "Kurdish", level: SkillLevel[5]}
    ],
    FRAMEWORKS: [
        {name: "PostgreSQL", level: SkillLevel[3]},
        {name: "SQLite", level: SkillLevel[3]},
        {name: "SQLAlchemy", level: SkillLevel[2]},
        {name: "Phaser (game engine)", level: SkillLevel[3]},
        {name: "FastAPI", level: SkillLevel[2]}
    ],
    COMPLEMENTARY: [
        {name: "Algorithms and Data Structures", level: SkillLevel[3]},
        {name: "Linux", level: SkillLevel[3]},
        {name: "Windows", level: SkillLevel[4]},
        {name: "Docker", level: SkillLevel[3]},
        {name: "Git", level: SkillLevel[3]}
    ]
};

type SkillCategory = keyof typeof Skills;

function getSkills(category: SkillCategory) {
    return Skills[category];
}



// Shows the skill button and highlights the skill category button
function show_skills(category: SkillCategory) {

    // Get and clear the container
    const container = document.getElementById("skill_container");
    container!.innerHTML = "";

    // Get the skills of the category
    const category_list = getSkills(category);

    // Remove button selection
    document.querySelectorAll(".skill_button")
        .forEach(button => button.classList.remove("selected"));

    // Add button selection
    document.getElementById(category.toLowerCase() + "_button")!
        .classList.add("selected");

    // Create and show the skill section
    category_list.forEach((skill: { name: string | null; }) => {

        // Create a button
        const button = document.createElement("button");
        button.className = "skill_item";
        button.textContent = skill.name;
        button.onmouseover = () => show_skill_level(category, skill);

        // Show the button
        container!.appendChild(button);

    });
}


// Shows the skill level
function show_skill_level(category: SkillCategory, skill: { name: any; level?: any; }) {
    const output = document.getElementById("skill_level");
    const levelIndex = Object.values(SkillLevel).indexOf(skill.level) + 1;

    const skill_icon_name = skill.name.toLowerCase().replaceAll(" ", "-");
    let skill_icon = `icons/${category.toLowerCase()}/${skill_icon_name}.svg`;

    if (category === "LANGUAGES") {
        skill_icon = `../flags/${skill_icon_name}_flag.png`
    }

    output!.innerHTML = `
        <div class="skill_level">
            <div class="skill_level_header">
                <div class="column" id="skill_showcase">
                    <h3>${skill.name}</h3>

                    <div class="skill_icon_container">
                        <img src="${skill_icon}" alt="${skill.name}" class="skill_icon">
                    </div>
                </div>

                <div class="column" id="experience_level">
                    <span class="skill_badge">Experience Level</span>

                    <div class="">
                        <img src="meters/meter_${levelIndex}.png" alt="${skill.level}" class="skill_meter">
                    </div>
                </div>
            </div>

        </div>
    `;

}



// -----------------
//  Contact section
// -----------------

// Handles the icon changing for the hovering event
document.querySelectorAll('.contact_item').forEach(item => {
    const image = item.querySelector("img");
    const originalSrc = image!.src;
    const hoverSrc = originalSrc.replace(".svg", "_hover.svg");

    item.addEventListener('mouseenter', () => {
        image!.src = hoverSrc;
    });

    item.addEventListener('mouseleave', () => {
        image!.src = originalSrc;
    });
});
