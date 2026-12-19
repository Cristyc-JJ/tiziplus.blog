import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import Layout from './Layout.vue';
import SpatialHero from './components/SpatialHero.vue';
import EdgeNodePromotion from './components/EdgeNodePromotion.vue';
import ContextualRanking from './components/ContextualRanking.vue';
import BrandCard from './components/BrandCard.vue';
import BrandProfile from './components/BrandProfile.vue';
import CompareMatrix from './components/CompareMatrix.vue';
import CostCalculator from './components/CostCalculator.vue';
import FAQSection from './components/FAQSection.vue';
import RelatedLinks from './components/RelatedLinks.vue';

import PearlArticleHero from './components/PearlArticleHero.vue';
import PearlArticleMeta from './components/PearlArticleMeta.vue';
import PearlArticleTOC from './components/PearlArticleTOC.vue';
import PearlAnswerFirst from './components/PearlAnswerFirst.vue';
import PearlChapterHeading from './components/PearlChapterHeading.vue';
import PearlKnowledgePanel from './components/PearlKnowledgePanel.vue';
import PearlComparisonTable from './components/PearlComparisonTable.vue';
import PearlRankingPanel from './components/PearlRankingPanel.vue';
import PearlBrandShowcase from './components/PearlBrandShowcase.vue';
import PearlStepGuide from './components/PearlStepGuide.vue';
import PearlTechnicalDiagram from './components/PearlTechnicalDiagram.vue';
import PearlWarningPanel from './components/PearlWarningPanel.vue';
import PearlFAQ from './components/PearlFAQ.vue';
import PearlRelatedArticles from './components/PearlRelatedArticles.vue';
import PearlArticleFooter from './components/PearlArticleFooter.vue';

import PearlBrandCard from './components/article/PearlBrandCard.vue';
import PearlPlanCards from './components/article/PearlPlanCards.vue';
import PearlComparison from './components/article/PearlComparison.vue';
import PearlDataPanel from './components/article/PearlDataPanel.vue';
import PearlInsight from './components/article/PearlInsight.vue';
import PearlProsCons from './components/article/PearlProsCons.vue';
import PearlFlowDiagram from './components/article/PearlFlowDiagram.vue';
import PearlCaseStudy from './components/article/PearlCaseStudy.vue';
import PearlCalculator from './components/article/PearlCalculator.vue';
import PearlTimeline from './components/article/PearlTimeline.vue';
import PearlWarning from './components/article/PearlWarning.vue';

import './styles/variables.css';
import './styles/luminous.css';
import './styles/layout.css';
import './styles/pearl-editorial.css';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('SpatialHero', SpatialHero);
    app.component('EdgeNodePromotion', EdgeNodePromotion);
    app.component('ContextualRanking', ContextualRanking);
    app.component('BrandCard', BrandCard);
    app.component('BrandProfile', BrandProfile);
    app.component('CompareMatrix', CompareMatrix);
    app.component('CostCalculator', CostCalculator);
    app.component('FAQSection', FAQSection);
    app.component('RelatedLinks', RelatedLinks);

    app.component('PearlArticleHero', PearlArticleHero);
    app.component('PearlArticleMeta', PearlArticleMeta);
    app.component('PearlArticleTOC', PearlArticleTOC);
    app.component('PearlAnswerFirst', PearlAnswerFirst);
    app.component('PearlChapterHeading', PearlChapterHeading);
    app.component('PearlKnowledgePanel', PearlKnowledgePanel);
    app.component('PearlComparisonTable', PearlComparisonTable);
    app.component('PearlRankingPanel', PearlRankingPanel);
    app.component('PearlBrandShowcase', PearlBrandShowcase);
    app.component('PearlStepGuide', PearlStepGuide);
    app.component('PearlTechnicalDiagram', PearlTechnicalDiagram);
    app.component('PearlWarningPanel', PearlWarningPanel);
    app.component('PearlFAQ', PearlFAQ);
    app.component('PearlRelatedArticles', PearlRelatedArticles);
    app.component('PearlArticleFooter', PearlArticleFooter);

    app.component('PearlBrandCard', PearlBrandCard);
    app.component('PearlPlanCards', PearlPlanCards);
    app.component('PearlComparison', PearlComparison);
    app.component('PearlDataPanel', PearlDataPanel);
    app.component('PearlInsight', PearlInsight);
    app.component('PearlProsCons', PearlProsCons);
    app.component('PearlFlowDiagram', PearlFlowDiagram);
    app.component('PearlCaseStudy', PearlCaseStudy);
    app.component('PearlCalculator', PearlCalculator);
    app.component('PearlTimeline', PearlTimeline);
    app.component('PearlWarning', PearlWarning);
  }
} satisfies Theme;
