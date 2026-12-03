import { useEffect, useRef, useState } from "react";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import php from "react-syntax-highlighter/dist/esm/languages/prism/php";
import materialDark from "react-syntax-highlighter/dist/esm/styles/prism/material-dark";
import useHashParam from "use-hash-param";
import { CheckIcon, CopyIcon, ExternalLinkIcon, SparklesIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import getLabels, { getFormattedLabels, getGender, getWords, loadGenderDictionary } from "@/api/LabelsAPI";
import PostTypeLabels from "@/Labels/PostTypeLabels";
import TaxonomyLabels from "@/Labels/TaxonomyLabels";

const REPOSITORY_URL = "https://github.com/nlemoine/wordpress-french-custom-post-type-custom-taxonomy-labels-generator";
const EXAMPLES = ["cheval", "petite annonce", "genre musical", "type de contenu"];
const primaryColor = "#1c8bbf";

const codeStyle = {
  ...materialDark,
  'code[class*="language-"]': {
    ...materialDark['code[class*="language-"]'],
    background: "transparent",
    fontSize: "13px",
  },
  'pre[class*="language-"]': {
    ...materialDark['pre[class*="language-"]'],
    background: "transparent",
    margin: 0,
    padding: "1rem 1.25rem",
    overflow: "visible",
  },
  operator: { color: primaryColor },
  punctuation: { color: primaryColor },
};

SyntaxHighlighter.registerLanguage("php", php);

function Field({ id, label, help, error, children }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      <p className={error ? "text-xs text-destructive" : "text-xs text-muted-foreground"}>{help}</p>
    </div>
  );
}

function Segmented({ label, value, onChange, options }) {
  return (
    <div className="grid gap-2">
      <span className="text-sm leading-none font-medium">{label}</span>
      <ToggleGroup
        type="single"
        variant="outline"
        aria-label={label}
        value={value}
        // Radix lets a single toggle group be emptied: keep the current value instead.
        onValueChange={(next) => next && onChange(next)}
        className="w-full"
      >
        {options.map((option) => (
          <ToggleGroupItem key={option.value} value={option.value} className="flex-1 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

function GenderHint({ name, gender, ready }) {
  if (!name) {
    return <p className="text-xs text-muted-foreground">Détecté automatiquement à partir du premier mot.</p>;
  }
  if (!ready && gender === "") {
    return <p className="text-xs text-muted-foreground">Détection du genre…</p>;
  }
  if (gender === "") {
    return <p className="text-xs text-amber-400">Genre inconnu : féminin par défaut, choisissez-le si besoin.</p>;
  }
  const detected = getGender(getWords(name).first);
  return <p className="text-xs text-muted-foreground">{gender === detected ? "Détecté automatiquement." : "Choisi manuellement."}</p>;
}

function EmptyState({ onPick }) {
  return (
    <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
      <SparklesIcon className="size-8 text-primary" />
      <div className="grid gap-1">
        <p className="font-medium">Saisissez un nom pour générer les labels</p>
        <p className="text-sm text-muted-foreground">Au singulier et en minuscules. Le pluriel, le genre et les élisions sont gérés.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {EXAMPLES.map((example) => (
          <Button key={example} variant="secondary" size="sm" onClick={() => onPick(example)}>
            {example}
          </Button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [name, setName] = useHashParam("name", "");
  const [type, setType] = useHashParam("type", "post-type");
  const [gender, setGender] = useState("");
  const [domain, setDomain] = useHashParam("domain", "");
  const [domainValid, setDomainValid] = useState(true);
  const [dictionaryReady, setDictionaryReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const copiedTimeout = useRef(null);

  useEffect(() => {
    loadGenderDictionary().then(() => setDictionaryReady(true));
    return () => clearTimeout(copiedTimeout.current);
  }, []);

  // Name typed (or read from the URL) before the dictionary was loaded.
  useEffect(() => {
    if (dictionaryReady && name && gender === "") {
      setGender(getGender(getWords(name).first) ?? "");
    }
  }, [dictionaryReady, name, gender]);

  const isPostType = type !== "taxonomy";
  const labelsType = isPostType ? PostTypeLabels : TaxonomyLabels;
  const labels = name.trim() && domainValid ? getLabels(labelsType, name, gender, domain) : [];
  const code = getFormattedLabels(labels);

  const changeName = (value) => {
    setName(value);
    setGender(value.trim() ? (getGender(getWords(value).first) ?? "") : "");
  };

  const onDomainChange = (e) => {
    setDomain(e.target.value);
    setDomainValid(e.target.checkValidity());
  };

  const onCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    clearTimeout(copiedTimeout.current);
    copiedTimeout.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <h1 className="text-lg font-semibold tracking-tight sm:text-xl">Générateur de labels WordPress</h1>
            <p className="text-sm text-muted-foreground">Pour types de publication et taxonomies personnalisés, en français.</p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <a href={REPOSITORY_URL} target="_blank" rel="noreferrer">
              GitHub
              <ExternalLinkIcon />
            </a>
          </Button>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-[minmax(0,1fr)] content-start gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <Card className="self-start lg:sticky lg:top-6">
          <CardHeader>
            <CardTitle>Paramètres</CardTitle>
            <CardDescription>Les labels se mettent à jour en direct.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <Segmented
              label="Type"
              value={type}
              onChange={setType}
              options={[
                { value: "post-type", label: "Type de publication" },
                { value: "taxonomy", label: "Taxonomie" },
              ]}
            />

            <Field id="name" label={isPostType ? "Nom du type de publication" : "Nom de la taxonomie"} help="Au singulier et en minuscules, par exemple « petite annonce ».">
              <Input id="name" value={name} onChange={(e) => changeName(e.target.value)} placeholder="article" autoComplete="off" autoFocus />
            </Field>

            <div className="grid gap-2">
              <Segmented
                label="Genre"
                value={gender}
                onChange={setGender}
                options={[
                  { value: "f", label: "Féminin" },
                  { value: "m", label: "Masculin" },
                ]}
              />
              <GenderHint name={name.trim()} gender={gender} ready={dictionaryReady} />
            </div>

            <Field
              id="domain"
              label="Domaine de traduction"
              help={domainValid ? "Facultatif. Sans domaine, les labels sont des chaînes brutes, sans __() ni _x()." : "Domaine invalide : lettres minuscules et tirets uniquement."}
              error={!domainValid}
            >
              <Input id="domain" value={domain} onChange={onDomainChange} placeholder="mon-theme" pattern="[a-z-]+" autoComplete="off" aria-invalid={!domainValid} />
            </Field>
          </CardContent>
        </Card>

        <Card className="min-w-0 gap-0 overflow-hidden py-0">
          <div className="flex items-center justify-between gap-3 border-b px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <span className="truncate font-mono text-sm">labels.php</span>
              {labels.length > 0 && <Badge variant="secondary">{labels.length} labels</Badge>}
            </div>
            <Button size="sm" onClick={onCopy} disabled={labels.length === 0}>
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span aria-live="polite">{copied ? "Copié" : "Copier"}</span>
            </Button>
          </div>
          {labels.length > 0 ? (
            <div className="overflow-x-auto bg-[#1b1b1b]">
              <SyntaxHighlighter language="php" style={codeStyle}>
                {code}
              </SyntaxHighlighter>
            </div>
          ) : (
            <EmptyState onPick={changeName} />
          )}
        </Card>
      </main>

      <footer className="border-t">
        <p className="mx-auto max-w-7xl px-4 py-4 text-xs text-muted-foreground sm:px-6">
          Le français a beaucoup d’exceptions : vérifiez le résultat.{" "}
          <a className="underline underline-offset-4 hover:text-foreground" href={`${REPOSITORY_URL}/issues`} target="_blank" rel="noreferrer">
            Signaler un cas mal géré
          </a>
        </p>
      </footer>
    </div>
  );
}
