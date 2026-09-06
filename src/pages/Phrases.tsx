import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { PhraseCard } from '../components/PhraseCard';
import { TileLink } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { findPhraseCategory, PHRASE_CATEGORIES } from '../data/phrases';
import { useLang, useT } from '../i18n';

/** Category grid. */
export function PhraseCategories() {
  const t = useT();
  const lang = useLang();

  return (
    <AppShell title={t.phrases.title} subtitle={t.phrases.subtitle} showBack>
      <div className="grid grid-cols-2 gap-3">
        {PHRASE_CATEGORIES.map((category) => (
          <TileLink
            key={category.id}
            to={`/fraser/${category.id}`}
            icon={category.icon}
            title={lang === 'fa' ? category.fa : category.sv}
            subtitle={t.phrases.categoryCount(category.phrases.length)}
          />
        ))}
      </div>
    </AppShell>
  );
}

/** All phrases in one category, with a small search box. */
function PhraseListView({ categoryId }: { categoryId?: string }) {
  const t = useT();
  const lang = useLang();
  const { markPhrasePractised } = useProgress();
  const [query, setQuery] = useState('');

  const category = categoryId ? findPhraseCategory(categoryId) : undefined;

  const phrases = useMemo(() => {
    if (!category) return [];
    const needle = query.trim().toLocaleLowerCase();
    if (!needle) return category.phrases;
    return category.phrases.filter(
      (p) =>
        p.sv.toLocaleLowerCase().includes(needle) ||
        p.fa.includes(needle) ||
        p.fahint.includes(needle),
    );
  }, [category, query]);

  if (!category) {
    return (
      <AppShell title={t.phrases.title} showBack>
        <p>{t.phrases.noResults}</p>
      </AppShell>
    );
  }

  return (
    <AppShell
      title={lang === 'fa' ? category.fa : category.sv}
      subtitle={t.phrases.categoryCount(category.phrases.length)}
      showBack
    >
      <label className="mb-4 block">
        <span className="sr-only">{t.phrases.searchPlaceholder}</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t.phrases.searchPlaceholder}
          className="w-full rounded-2xl border px-4 py-3 text-base"
          style={{
            backgroundColor: 'var(--bg-raised)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
            minHeight: 48,
          }}
        />
      </label>

      {phrases.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>{t.phrases.noResults}</p>
      ) : (
        <div className="space-y-4">
          {phrases.map((phrase) => (
            <PhraseCard key={phrase.id} phrase={phrase} onPractised={markPhrasePractised} />
          ))}
        </div>
      )}
    </AppShell>
  );
}

/** Public route component: see the comment inside. */
export function PhraseList() {
  const { categoryId } = useParams<{ categoryId: string }>();
  // Remounting when the id changes resets every piece of state below.
  // React Router reuses the same component instance for two ids on the same
  // route, so without this a half-finished exercise leaks into the next one.
  return <PhraseListView key={categoryId ?? 'none'} categoryId={categoryId} />;
}
