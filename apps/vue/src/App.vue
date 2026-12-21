<script setup lang="ts">
import { portfolioData } from "@chameleon/content";
import MarqueeTape from "./components/MarqueeTape.vue";
import HeroSticker from "./components/HeroSticker.vue";
import SkillsBoard from "./components/SkillsBoard.vue";
import TechStackArcade from "./components/TechStackArcade.vue";
import WorkTradingCards from "./components/WorkTradingCards.vue";
import ProjectsArcade from "./components/ProjectsArcade.vue";
import EducationStamp from "./components/EducationStamp.vue";
import DispatchFooter from "./components/DispatchFooter.vue";
</script>

<template>
  <div class="zine-shell">
    <a href="#main-content" class="skip-link">Skip to main content</a>

    <header class="zine-masthead">
      <div class="zine-masthead__inner">
        <a href="#hero" class="zine-brand">
          <span class="zine-brand__badge">ZINE LAB</span>
          <span>{{ portfolioData.greeting.username.toUpperCase() }} // ARCADE</span>
        </a>

        <nav class="zine-nav" aria-label="Section navigation">
          <a
            v-if="portfolioData.skillsSection.display"
            href="#skills"
            class="zine-nav__link"
          >
            Skills
          </a>
          <a
            v-if="portfolioData.techStack.viewSkillBars"
            href="#stack"
            class="zine-nav__link"
          >
            Stack
          </a>
          <a
            v-if="portfolioData.workExperiences.display"
            href="#work"
            class="zine-nav__link"
          >
            Cards
          </a>
          <a
            v-if="portfolioData.bigProjects.display && portfolioData.bigProjects.projects.length > 0"
            href="#projects"
            class="zine-nav__link"
          >
            Projects
          </a>
          <a
            v-if="portfolioData.educationInfo.display"
            href="#education"
            class="zine-nav__link"
          >
            Edu
          </a>
          <a href="#contact" class="zine-nav__link">Dispatch</a>
        </nav>
      </div>
    </header>

    <main id="main-content">
      <MarqueeTape />

      <HeroSticker
        :greeting="portfolioData.greeting"
        :is-hireable="portfolioData.isHireable"
      />

      <SkillsBoard :skills-section="portfolioData.skillsSection" />

      <TechStackArcade :tech-stack="portfolioData.techStack" />

      <WorkTradingCards :work-experiences="portfolioData.workExperiences" />

      <ProjectsArcade :big-projects="portfolioData.bigProjects" />

      <EducationStamp :education-info="portfolioData.educationInfo" />
    </main>

    <DispatchFooter
      :contact-info="portfolioData.contactInfo"
      :social-list="portfolioData.socialList"
      :show-socials="portfolioData.socialMediaLinks.display"
      :username="portfolioData.greeting.username"
    />
  </div>
</template>
