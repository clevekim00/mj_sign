import { useEffect } from 'react';
import { languages, setLanguage, useUi } from '../uiLanguage';
import { profiles } from '../services/input';

export function LanguagePicker({composer = false}: {composer?: boolean}) {
  const {lang, t} = useUi();
  const title = composer ? t('compose') : t('sign');
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    document.title = 'LinguaSign · ' + title;
  }, [lang, title]);
  return <label className="ui-language">{t('screen')}
    <select value={lang} aria-label={t('language')} onChange={e => setLanguage(e.target.value)}>
      {languages.map(code => <option key={code} lang={code} value={code}>
        {profiles.find(profile => profile.locale.startsWith(code + '-'))?.label}
      </option>)}
    </select>
  </label>;
}
