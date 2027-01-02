/** The drawings in TownScene.vue. The services use their own page's slug. */
export type SceneName = 'services' | 'custom-software' | 'systems-integration' | 'web-development' | 'work' | 'about' | 'contact' | 'blog' | 'privacy' | 'lost'

export const serviceScene = (path: string) => path.split('/').pop() as SceneName
