const sections = [
  {
    id: 'home',
    title: '首页',
    keywords: ['华体会', '首页', '体育', '电竞'],
    content: '欢迎来到华体会平台，提供丰富的体育和电竞内容。'
  },
  {
    id: 'sports',
    title: '体育专区',
    keywords: ['华体会', '足球', '篮球', '网球', '体育赛事'],
    content: '涵盖全球热门体育赛事资讯与数据分析。'
  },
  {
    id: 'esports',
    title: '电竞专区',
    keywords: ['华体会', '英雄联盟', 'DOTA2', 'CS:GO', '电竞赛事'],
    content: '实时追踪电竞赛事动态与战队排名。'
  },
  {
    id: 'news',
    title: '新闻中心',
    keywords: ['华体会', '新闻', '公告', '活动'],
    content: '获取华体会平台最新公告与优惠活动。'
  }
];

const urlBase = 'https://appofficial-hth.com.cn';

function filterSections(query) {
  if (!query || query.trim() === '') {
    return sections;
  }
  const lowerQuery = query.toLowerCase().trim();
  return sections.filter(section => {
    const matchTitle = section.title.toLowerCase().includes(lowerQuery);
    const matchContent = section.content.toLowerCase().includes(lowerQuery);
    const matchKeywords = section.keywords.some(keyword =>
      keyword.toLowerCase().includes(lowerQuery)
    );
    return matchTitle || matchContent || matchKeywords;
  });
}

function getSectionById(id) {
  return sections.find(section => section.id === id) || null;
}

function generateSectionLink(sectionId) {
  return `${urlBase}/section/${encodeURIComponent(sectionId)}`;
}

function displaySearchResults(query) {
  const results = filterSections(query);
  if (results.length === 0) {
    console.log('未找到匹配的内容分区。');
    return;
  }
  results.forEach(section => {
    console.log(`[${section.title}] ${section.content}`);
    console.log(`关键词: ${section.keywords.join(', ')}`);
    console.log(`链接: ${generateSectionLink(section.id)}`);
    console.log('---');
  });
}

const searchQuery = '华体会';
displaySearchResults(searchQuery);