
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
        {name: "Phaser", level: SkillLevel[3]},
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
type Skill = typeof Skills[SkillCategory][number]

function getSkills(category: SkillCategory): Skill[] {
    return Skills[category];
}


let currentSkillCategory: SkillCategory | undefined;
let currentSkill: Skill | undefined;



// Shows the skill button and highlights the skill category button
function show_skills(category: SkillCategory) {

    // Edit only changing container
    if (currentSkillCategory != undefined) {
        if (category === currentSkillCategory) {
            return;
        }
    }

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

    // Delete previous skill level section
    document.getElementById("skill_level")!.innerHTML = "";

    // Create and show the skill section
    category_list.forEach((skill: Skill) => {

        // Create a button
        const button = document.createElement("button");
        button.className = "skill_item";
        button.id = `${skill.name}_skill_item`
        button.type = "button";

        // Create the image inside the button
        const img = document.createElement("img");
        img.src = get_skill_icon_path(category, skill.name!);
        img.alt = skill.name!;

        // Add the image to the button
        button.appendChild(img);

        // Create hover effect
        button.onmouseover = () => get_show_skill_level_func(category, skill)

        // Show the button
        container!.appendChild(button);

    });

    currentSkillCategory = category;
}


function get_show_skill_level_func(category: SkillCategory, skill: Skill) {

    // Only apply, if the skill is new one
    if (currentSkill != undefined) {
        if (currentSkill === skill) {
            return;
        }
    }

    // Hover effect
    show_skill_level(category, skill);

    // Remove selections
    document.querySelectorAll(".skill_item")
        .forEach(skill_level => skill_level.classList.remove("selected"));

    // Add skill selection
    document.getElementById(`${skill.name}_skill_item`)
        ?.classList.add("selected");

    currentSkill = skill;
}


// Shows the skill level
function show_skill_level(category: SkillCategory, skill: Skill) {
    const output = document.getElementById("skill_level");
    const levelIndex = Object.values(SkillLevel).indexOf(skill.level) + 1;

    output!.innerHTML = `
        <div class="skill_level">
            <div class="skill_level_header">
                <div class="column" id="skill_showcase">
                    <h3><span>${skill.name}</span></h3>

                    <div class="skill_icon_container">
                        <img src="${get_skill_icon_path(category, skill.name)}" alt="${skill.name}" class="skill_icon">
                    </div>
                </div>

                <div class="column" id="experience_level">
                        <span class="skill_badge">Experience Level</span>

                        <img src="meters/meter_${levelIndex}.png" 
                            alt="${skill.level}" class="skill_meter"
                        >
                </div>
            </div>

        </div>
    `;

}


function get_skill_icon_path(category: SkillCategory, skill_name: string) {
    const skill_icon_name = skill_name.toLowerCase().replaceAll(" ", "-");
    let skill_icon = `icons/${category.toLowerCase()}/${skill_icon_name}.svg`;

    if (category === "LANGUAGES") {
        skill_icon = `../flags/${skill_icon_name}_flag.png`
    }

    return skill_icon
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
