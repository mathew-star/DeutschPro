"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { CalendarClock, Pencil, Plus, RefreshCw, Search, Shuffle, Trash2, Wand2 } from "lucide-react";
import { toast } from "sonner";
import {
  createDailyQuestion,
  deleteDailyQuestion,
  getDailySchedule,
  listDailyQuestions,
  listDailyTracks,
  prepareDailySchedule,
  reshuffleDailySet,
  searchDailyWords,
  swapDailyWord,
  updateDailyQuestion,
} from "@/lib/admin/services";
import { GENERAL_PROFESSION_FILTER } from "@/lib/admin/types";
import { dailyQuestionFormSchema, type DailyQuestionFormValues } from "@/lib/admin/validation/schemas";
import type { DailyTrack, ScheduledDay } from "@/lib/daily/admin-service";
import { EmptyState } from "@/components/admin/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
const KINDS = [
  { value: "situation", label: "At work (situation)" },
  { value: "vocabulary", label: "Words for work" },
  { value: "grammar", label: "Grammar" },
] as const;
const KIND_LABEL: Record<string, string> = {
  article: "der/die/das",
  meaning: "Meaning",
  grammar: "Grammar (lesson)",
  authored: "Admin question",
};
const ANY = "any";
const PAGE_SIZE = 20;

const trackKey = (id: string | null) => id ?? GENERAL_PROFESSION_FILTER;
const fromTrackKey = (key: string) => (key === GENERAL_PROFESSION_FILTER ? null : key);
const dayLabel = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const formatDay = (day: string) => dayLabel.format(new Date(`${day}T00:00:00Z`));

const keys = {
  tracks: ["admin", "daily", "tracks"] as const,
  schedule: (track: string) => ["admin", "daily", "schedule", track] as const,
  questions: (track: string, search: string, page: number) => ["admin", "daily", "questions", track, search, page] as const,
};

export function DailyManager() {
  const [track, setTrack] = useState<string>(GENERAL_PROFESSION_FILTER);
  const tracks = useQuery({ queryKey: keys.tracks, queryFn: listDailyTracks });
  const current = tracks.data?.find((t) => trackKey(t.professionId) === track);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Daily Practice</h1>
        <p className="text-sm text-muted-foreground">
          Every track gets a new word and 5 questions each day, built automatically from vocabulary, lesson exercises and your
          questions below. Nothing repeats until the pool runs out.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="grid gap-2 sm:w-72">
          <Label htmlFor="daily-track">Track</Label>
          <Select value={track} onValueChange={setTrack}>
            <SelectTrigger id="daily-track">
              <SelectValue placeholder="General" />
            </SelectTrigger>
            <SelectContent>
              {(tracks.data ?? []).map((t) => (
                <SelectItem key={trackKey(t.professionId)} value={trackKey(t.professionId)}>
                  {t.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {tracks.isLoading ? <Skeleton className="h-20 w-full" /> : current ? <PoolHealth track={current} /> : null}

      <Tabs defaultValue="schedule">
        <TabsList>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="bank">Question bank</TabsTrigger>
        </TabsList>
        <TabsContent value="schedule" className="mt-4">
          <ScheduleTab track={track} />
        </TabsContent>
        <TabsContent value="bank" className="mt-4">
          <QuestionBank track={track} tracks={tracks.data ?? []} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function PoolHealth({ track }: { track: DailyTrack }) {
  const low = track.freshDays < 30;
  const items = [
    { label: "Nouns for word of the day", value: track.words },
    { label: "Admin questions (incl. General)", value: track.authored },
    { label: "Grammar exercises (A1–B1)", value: track.grammar },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <Card key={item.label} className="py-4">
          <CardContent className="px-4">
            <p className="text-xs text-muted-foreground">{item.label}</p>
            <p className="text-2xl font-semibold tabular-nums">{item.value}</p>
          </CardContent>
        </Card>
      ))}
      <Card className={low ? "border-amber-500/60 py-4" : "py-4"}>
        <CardContent className="px-4">
          <p className="text-xs text-muted-foreground">Fresh content for about</p>
          <p className="text-2xl font-semibold tabular-nums">{track.freshDays} days</p>
          {low ? <p className="mt-1 text-xs text-amber-600">Add vocabulary or questions so days don&apos;t repeat soon.</p> : null}
        </CardContent>
      </Card>
    </div>
  );
}

// ── Schedule ────────────────────────────────────────────────────────────────

function ScheduleTab({ track }: { track: string }) {
  const queryClient = useQueryClient();
  const schedule = useQuery({ queryKey: keys.schedule(track), queryFn: () => getDailySchedule(track) });
  const [reshuffle, setReshuffle] = useState<ScheduledDay | null>(null);
  const [swap, setSwap] = useState<ScheduledDay | null>(null);
  const refresh = () => queryClient.invalidateQueries({ queryKey: keys.schedule(track) });

  const prepare = useMutation({
    mutationFn: () => prepareDailySchedule(track),
    onSuccess: (created) => {
      toast.success(created > 0 ? `Built ${created} upcoming ${created === 1 ? "day" : "days"}` : "The next 14 days are already built");
      void refresh();
    },
    onError: (e) => toast.error(e.message),
  });

  const reshuffleMutation = useMutation({
    mutationFn: (setId: string) => reshuffleDailySet(setId),
    onSuccess: () => {
      toast.success("Day reshuffled");
      setReshuffle(null);
      void refresh();
    },
    onError: (e) => toast.error(e.message),
  });

  if (schedule.isLoading) return <Skeleton className="h-96 w-full" />;
  if (schedule.isError || !schedule.data) {
    return (
      <EmptyState
        title="Couldn't load the schedule"
        description={schedule.error?.message ?? "Please try again."}
        actionLabel="Retry"
        onAction={() => void schedule.refetch()}
      />
    );
  }

  const { today, days } = schedule.data;
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Days build themselves on the first visit. Build them ahead to review them; you can reshuffle or change the word of any
          day nobody has played yet. Days are in Berlin time.
        </p>
        <Button onClick={() => prepare.mutate()} disabled={prepare.isPending} className="shrink-0">
          <Wand2 className="size-4" /> {prepare.isPending ? "Building…" : "Build next 14 days"}
        </Button>
      </div>

      <ol className="grid gap-3 lg:grid-cols-2">
        {days.map(({ day, set }) => (
          <li key={day}>
            <Card className={day === today ? "border-primary py-4" : day < today ? "py-4 opacity-75" : "py-4"}>
              <CardContent className="space-y-3 px-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{formatDay(day)}</span>
                  {day === today ? <Badge>Today</Badge> : null}
                  {set?.source === "admin" ? <Badge variant="secondary">Edited</Badge> : null}
                  {set ? (
                    <span className="ml-auto text-xs text-muted-foreground">
                      {set.plays} signed-in {set.plays === 1 ? "learner" : "learners"}
                    </span>
                  ) : null}
                </div>
                {!set ? (
                  <p className="text-sm text-muted-foreground">
                    {day < today ? "Nobody practised this day." : "Not built yet. It builds on the first visit."}
                  </p>
                ) : (
                  <>
                    <p className="text-sm">
                      <span className="text-muted-foreground">Word: </span>
                      {set.word ? (
                        <>
                          <strong>{set.word.label}</strong> <span className="text-muted-foreground">({set.word.en})</span>
                        </>
                      ) : (
                        <span className="text-muted-foreground">none</span>
                      )}
                    </p>
                    <ol className="space-y-1.5 text-sm">
                      {set.questions.map((qn, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="w-4 shrink-0 text-muted-foreground">{i + 1}.</span>
                          <span className="min-w-0">
                            <Badge variant="outline" className="mr-1.5 align-middle text-[10px]">
                              {KIND_LABEL[qn.kind] ?? qn.kind}
                            </Badge>
                            <span className="break-words">{qn.prompt}</span>
                            <span className="text-muted-foreground"> → {qn.answer}</span>
                          </span>
                        </li>
                      ))}
                    </ol>
                    {set.editable ? (
                      <div className="flex flex-wrap gap-2 pt-1">
                        <Button size="sm" variant="outline" onClick={() => setReshuffle(set)}>
                          <Shuffle className="size-4" /> Reshuffle
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setSwap(set)}>
                          <RefreshCw className="size-4" /> Change word
                        </Button>
                      </div>
                    ) : null}
                  </>
                )}
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>

      <AlertDialog open={!!reshuffle} onOpenChange={(open) => !open && setReshuffle(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reshuffle {reshuffle ? formatDay(reshuffle.day) : ""}?</AlertDialogTitle>
            <AlertDialogDescription>
              The word and all 5 questions are replaced with new ones. Questions pinned to this date stay.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={reshuffleMutation.isPending}
              onClick={() => reshuffle && reshuffleMutation.mutate(reshuffle.id)}
            >
              Reshuffle
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <SwapWordDialog track={track} set={swap} onClose={() => setSwap(null)} onSwapped={refresh} />
    </div>
  );
}

function SwapWordDialog({
  track,
  set,
  onClose,
  onSwapped,
}: {
  track: string;
  set: ScheduledDay | null;
  onClose: () => void;
  onSwapped: () => void;
}) {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const results = useQuery({
    queryKey: ["admin", "daily", "words", track, submitted],
    queryFn: () => searchDailyWords(track, submitted),
    enabled: !!set,
  });
  const swap = useMutation({
    mutationFn: (vocabItemId: string) => swapDailyWord(set?.id ?? "", vocabItemId),
    onSuccess: () => {
      toast.success("Word changed");
      onSwapped();
      onClose();
    },
    onError: (e) => toast.error(e.message),
  });

  return (
    <Dialog open={!!set} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Change the word for {set ? formatDay(set.day) : ""}</DialogTitle>
          <DialogDescription>Nouns with an article and an example sentence from this track&apos;s vocabulary.</DialogDescription>
        </DialogHeader>
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(query);
          }}
        >
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search German or English" aria-label="Search words" />
          <Button type="submit" variant="outline">
            <Search className="size-4" /> Search
          </Button>
        </form>
        <ul className="max-h-80 space-y-1 overflow-y-auto">
          {results.isLoading ? <Skeleton className="h-24 w-full" /> : null}
          {results.data?.length === 0 ? <li className="text-sm text-muted-foreground">No matching nouns.</li> : null}
          {results.data?.map((w) => (
            <li key={w.id}>
              <button
                type="button"
                disabled={swap.isPending}
                onClick={() => swap.mutate(w.id)}
                className="flex min-h-11 w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm hover:bg-muted"
              >
                <strong>{w.label}</strong>
                <span className="truncate text-muted-foreground">{w.en}</span>
              </button>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}

// ── Question bank ───────────────────────────────────────────────────────────

type BankQuestion = Awaited<ReturnType<typeof listDailyQuestions>>["items"][number];

const emptyForm = (professionId: string | null): DailyQuestionFormValues => ({
  professionId,
  kind: "situation",
  level: null,
  prompt: "",
  hint: "",
  options: ["", "", "", ""],
  correctIndex: 0,
  explanation: "",
  scheduledFor: "",
  isActive: true,
});

function QuestionBank({ track, tracks }: { track: string; tracks: DailyTrack[] }) {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<BankQuestion | "new" | null>(null);
  const [deleting, setDeleting] = useState<BankQuestion | null>(null);

  const list = useQuery({
    queryKey: keys.questions(track, submitted, page),
    queryFn: () => listDailyQuestions(track, { search: submitted, page, pageSize: PAGE_SIZE }),
  });
  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: ["admin", "daily", "questions"] });
    void queryClient.invalidateQueries({ queryKey: keys.tracks });
  };

  const remove = useMutation({
    mutationFn: (id: string) => deleteDailyQuestion(id),
    onSuccess: () => {
      toast.success("Question deleted");
      setDeleting(null);
      invalidate();
    },
    onError: (e) => toast.error(e.message),
  });

  const totalPages = list.data ? Math.max(1, Math.ceil(list.data.total / PAGE_SIZE)) : 1;
  const trackName = tracks.find((t) => trackKey(t.professionId) === track)?.name ?? "General";

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <form
          className="flex gap-2 sm:w-96"
          onSubmit={(event) => {
            event.preventDefault();
            setPage(1);
            setSubmitted(search.trim());
          }}
        >
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search questions" aria-label="Search questions" />
          <Button type="submit" variant="outline">
            <Search className="size-4" />
            <span className="sr-only">Search</span>
          </Button>
        </form>
        <Button onClick={() => setEditing("new")}>
          <Plus className="size-4" /> Add question
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        {track === GENERAL_PROFESSION_FILTER
          ? "General questions can appear on every track."
          : `Questions written for ${trackName}. This track also uses General questions.`}{" "}
        Up to 2 a day, least recently used first. A question with a date only appears on that date.
      </p>

      {list.isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : !list.data || list.data.items.length === 0 ? (
        <EmptyState
          title={submitted ? "No matching questions" : "No questions on this track yet"}
          description="The daily sets still work without them: they use vocabulary and lesson exercises. Add workplace situations to make days more personal."
          actionLabel="Add question"
          onAction={() => setEditing("new")}
        />
      ) : (
        <ul className="grid gap-3">
          {list.data.items.map((question) => (
            <li key={question.id}>
              <Card className="py-4">
                <CardContent className="space-y-2 px-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{KINDS.find((k) => k.value === question.kind)?.label ?? question.kind}</Badge>
                    {question.level ? <Badge variant="outline">{question.level}</Badge> : null}
                    {question.scheduledFor ? (
                      <Badge variant="secondary">
                        <CalendarClock className="size-3" /> {formatDay(question.scheduledFor)}
                      </Badge>
                    ) : null}
                    {!question.isActive ? <Badge variant="secondary">Inactive</Badge> : null}
                    <div className="ml-auto flex gap-1">
                      <Button size="icon-sm" variant="ghost" onClick={() => setEditing(question)} aria-label="Edit question">
                        <Pencil className="size-4" />
                      </Button>
                      <Button size="icon-sm" variant="ghost" onClick={() => setDeleting(question)} aria-label="Delete question">
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                  <p className="font-medium break-words">{question.prompt}</p>
                  <ul className="flex flex-wrap gap-1.5 text-sm">
                    {question.options.map((option, i) => (
                      <li
                        key={i}
                        className={
                          i === question.correctIndex
                            ? "rounded border border-emerald-500/50 bg-emerald-500/10 px-2 py-0.5"
                            : "rounded border px-2 py-0.5 text-muted-foreground"
                        }
                      >
                        {option}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {totalPages > 1 ? (
        <div className="flex items-center justify-end gap-2">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
            Next
          </Button>
        </div>
      ) : null}

      {editing ? (
        <QuestionDialog
          key={editing === "new" ? "new" : editing.id}
          question={editing === "new" ? null : editing}
          defaultTrack={fromTrackKey(track)}
          tracks={tracks}
          onClose={() => setEditing(null)}
          onSaved={invalidate}
        />
      ) : null}

      <AlertDialog open={!!deleting} onOpenChange={(open) => !open && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this question?</AlertDialogTitle>
            <AlertDialogDescription>
              Days that already used it keep their copy. To stop using it without deleting, edit it and switch it off.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction disabled={remove.isPending} onClick={() => deleting && remove.mutate(deleting.id)}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function QuestionDialog({
  question,
  defaultTrack,
  tracks,
  onClose,
  onSaved,
}: {
  question: BankQuestion | null;
  defaultTrack: string | null;
  tracks: DailyTrack[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const form = useForm<DailyQuestionFormValues>({
    resolver: zodResolver(dailyQuestionFormSchema),
    defaultValues: question
      ? {
          professionId: question.professionId,
          kind: question.kind,
          level: question.level,
          prompt: question.prompt,
          hint: question.hint ?? "",
          options: [0, 1, 2, 3].map((i) => question.options[i] ?? "") as DailyQuestionFormValues["options"],
          correctIndex: question.correctIndex,
          explanation: question.explanation,
          scheduledFor: question.scheduledFor ?? "",
          isActive: question.isActive,
        }
      : emptyForm(defaultTrack),
  });

  const save = useMutation({
    mutationFn: (values: DailyQuestionFormValues) =>
      question ? updateDailyQuestion(question.id, values) : createDailyQuestion(values),
    onSuccess: () => {
      toast.success(question ? "Question updated" : "Question added");
      onSaved();
      onClose();
    },
    onError: (e) => toast.error(e.message),
  });

  const { errors } = form.formState;
  const correct = form.watch("correctIndex");

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{question ? "Edit question" : "Add a daily question"}</DialogTitle>
          <DialogDescription>
            Changes apply to days that aren&apos;t built yet. Days already built keep the version they were built with.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit((values) => save.mutate(values))} className="grid gap-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="grid gap-2">
              <Label>Track</Label>
              <Select
                value={trackKey(form.watch("professionId"))}
                onValueChange={(v) => form.setValue("professionId", fromTrackKey(v))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {tracks.map((t) => (
                    <SelectItem key={trackKey(t.professionId)} value={trackKey(t.professionId)}>
                      {t.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Type</Label>
              <Select
                value={form.watch("kind")}
                onValueChange={(v) => form.setValue("kind", v as DailyQuestionFormValues["kind"])}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {KINDS.map((k) => (
                    <SelectItem key={k.value} value={k.value}>
                      {k.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Level</Label>
              <Select
                value={form.watch("level") ?? ANY}
                onValueChange={(v) => form.setValue("level", v === ANY ? null : (v as (typeof LEVELS)[number]))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ANY}>Any level</SelectItem>
                  {LEVELS.map((l) => (
                    <SelectItem key={l} value={l}>
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="dq-prompt">Question</Label>
            <Textarea id="dq-prompt" rows={2} placeholder="Der Patient klagt über Schmerzen. Was fragen Sie?" {...form.register("prompt")} />
            <p className="text-xs text-muted-foreground">Use **double asterisks** to make a word bold.</p>
            {errors.prompt ? <p className="text-xs text-destructive">{errors.prompt.message}</p> : null}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="dq-hint">Hint (optional, shown under the question)</Label>
            <Input id="dq-hint" placeholder="e.g. the English meaning" {...form.register("hint")} />
          </div>

          <fieldset className="grid gap-2">
            <legend className="mb-1 text-sm font-medium">Options (2–4). Pick the correct one.</legend>
            {([0, 1, 2, 3] as const).map((i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="dq-correct"
                  checked={correct === i}
                  onChange={() => form.setValue("correctIndex", i, { shouldValidate: true })}
                  aria-label={`Option ${i + 1} is correct`}
                  className="size-5 accent-emerald-600"
                />
                <Input placeholder={i < 2 ? `Option ${i + 1}` : `Option ${i + 1} (optional)`} {...form.register(`options.${i}`)} />
              </div>
            ))}
            {errors.options ? <p className="text-xs text-destructive">{errors.options.message ?? errors.options.root?.message}</p> : null}
            {errors.correctIndex ? <p className="text-xs text-destructive">{errors.correctIndex.message}</p> : null}
          </fieldset>

          <div className="grid gap-2">
            <Label htmlFor="dq-explanation">Explanation (shown after answering)</Label>
            <Textarea id="dq-explanation" rows={2} {...form.register("explanation")} />
            {errors.explanation ? <p className="text-xs text-destructive">{errors.explanation.message}</p> : null}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:items-end">
            <div className="grid gap-2">
              <Label htmlFor="dq-date">Show on a specific date (optional)</Label>
              <Input id="dq-date" type="date" {...form.register("scheduledFor")} />
              <p className="text-xs text-muted-foreground">Leave empty to rotate it in automatically.</p>
            </div>
            <div className="flex items-center gap-2 pb-6">
              <Switch id="dq-active" checked={form.watch("isActive")} onCheckedChange={(v) => form.setValue("isActive", v)} />
              <Label htmlFor="dq-active">Active</Label>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={save.isPending}>
              {save.isPending ? "Saving…" : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
