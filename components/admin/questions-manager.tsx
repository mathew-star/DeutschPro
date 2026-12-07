"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Eye,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import {
  createQuestion,
  deleteQuestion,
  importQuestionsCsv,
  listProfessions,
  listQuestions,
  updateQuestion,
} from "@/lib/admin/services";
import { GENERAL_PROFESSION_FILTER, type Question } from "@/lib/admin/types";
import {
  questionSchema,
  type QuestionFormValues,
} from "@/lib/admin/validation/schemas";
import {
  ANSWER_OPTIONS,
  CEFR_LEVELS,
  DEFAULT_PAGE_SIZE,
  SKILL_TAGS,
} from "@/lib/admin/constants";
import { CsvImportDialog } from "@/components/admin/csv-import-dialog";
import { EmptyState } from "@/components/admin/empty-state";
import { QUESTION_CSV_TEMPLATE } from "@/lib/admin/import/questions-csv";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";

const defaultValues: QuestionFormValues = {
  questionText: "",
  optionA: "",
  optionB: "",
  optionC: "",
  optionD: "",
  correctOption: 0,
  explanation: "",
  cefrLevel: "A1",
  skillTag: "grammar",
  professionId: null,
  difficultyScore: 5,
  isActive: true,
};

function QuestionFormFields({
  form,
  professions,
}: {
  form: ReturnType<typeof useForm<QuestionFormValues>>;
  professions: { id: string; nameEn: string }[];
}) {
  const { register, setValue, watch } = form;
  const values = watch();

  return (
    <div className="grid gap-4 py-2">
      <div className="grid gap-2">
        <Label htmlFor="questionText">Question</Label>
        <Textarea id="questionText" rows={3} {...register("questionText")} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {(["optionA", "optionB", "optionC", "optionD"] as const).map(
          (field, index) => (
            <div key={field} className="grid gap-2">
              <Label htmlFor={field}>Option {String.fromCharCode(65 + index)}</Label>
              <Input id={field} {...register(field)} />
            </div>
          )
        )}
      </div>
      <div className="grid gap-2">
        <Label>Correct Answer</Label>
        <Select
          value={String(values.correctOption)}
          onValueChange={(v) =>
            setValue("correctOption", Number(v) as 0 | 1 | 2 | 3)
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ANSWER_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={String(opt.value)}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="explanation">Explanation</Label>
        <Textarea id="explanation" rows={2} {...register("explanation")} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="grid gap-2">
          <Label>CEFR Level</Label>
          <Select
            value={values.cefrLevel}
            onValueChange={(v) =>
              setValue("cefrLevel", v as QuestionFormValues["cefrLevel"])
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CEFR_LEVELS.map((level) => (
                <SelectItem key={level} value={level}>
                  {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label>Skill Tag</Label>
          <Select
            value={values.skillTag}
            onValueChange={(v) =>
              setValue("skillTag", v as QuestionFormValues["skillTag"])
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SKILL_TAGS.map((tag) => (
                <SelectItem key={tag.value} value={tag.value}>
                  {tag.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label>Profession</Label>
          <Select
            value={values.professionId ?? "none"}
            onValueChange={(v) =>
              setValue("professionId", v === "none" ? null : v)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="General question" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">General (no profession)</SelectItem>
              {professions.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.nameEn}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="difficultyScore">Difficulty (1–10)</Label>
          <Input
            id="difficultyScore"
            type="number"
            min={1}
            max={10}
            {...register("difficultyScore", { valueAsNumber: true })}
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Switch
          id="isActive"
          checked={values.isActive}
          onCheckedChange={(checked) => setValue("isActive", checked)}
        />
        <Label htmlFor="isActive">Active</Label>
      </div>
    </div>
  );
}

export function QuestionsManager() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [cefrLevel, setCefrLevel] = useState("all");
  const [skillTag, setSkillTag] = useState("all");
  const [professionId, setProfessionId] = useState("all");
  const [page, setPage] = useState(1);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [previewQuestion, setPreviewQuestion] = useState<Question | null>(null);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Question | null>(null);
  const [importOpen, setImportOpen] = useState(false);

  const professionsQuery = useQuery({
    queryKey: ["admin", "professions"],
    queryFn: listProfessions,
  });

  const questionsQuery = useQuery({
    queryKey: [
      "admin",
      "questions",
      { search, cefrLevel, skillTag, professionId, page },
    ],
    queryFn: () =>
      listQuestions({
        search,
        cefrLevel,
        skillTag,
        professionId,
        page,
        pageSize: DEFAULT_PAGE_SIZE,
      }),
  });

  const form = useForm<QuestionFormValues>({
    resolver: zodResolver(questionSchema),
    defaultValues,
  });

  const professionMap = useMemo(() => {
    const map = new Map<string, string>();
    professionsQuery.data?.forEach((p) => map.set(p.id, p.nameEn));
    return map;
  }, [professionsQuery.data]);

  const saveMutation = useMutation({
    mutationFn: async (values: QuestionFormValues) => {
      if (editingQuestion) {
        return updateQuestion(editingQuestion.id, values);
      }
      return createQuestion(values);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "questions"] });
      toast.success(editingQuestion ? "Question updated" : "Question created");
      setDialogOpen(false);
      setEditingQuestion(null);
      form.reset(defaultValues);
    },
    onError: (error) => toast.error(error.message || "Failed to save question"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteQuestion(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "questions"] });
      toast.success("Question deleted");
      setDeleteTarget(null);
    },
    onError: (error) => toast.error(error.message || "Failed to delete question"),
  });

  function openCreate() {
    setEditingQuestion(null);
    form.reset(defaultValues);
    setDialogOpen(true);
  }

  function openEdit(question: Question) {
    setEditingQuestion(question);
    form.reset({
      questionText: question.questionText,
      optionA: question.optionA,
      optionB: question.optionB,
      optionC: question.optionC,
      optionD: question.optionD,
      correctOption: question.correctOption,
      explanation: question.explanation,
      cefrLevel: question.cefrLevel,
      skillTag: question.skillTag,
      professionId: question.professionId,
      difficultyScore: question.difficultyScore,
      isActive: question.isActive,
    });
    setDialogOpen(true);
  }

  const totalPages = Math.ceil(
    (questionsQuery.data?.total ?? 0) / DEFAULT_PAGE_SIZE
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Question Bank</h1>
          <p className="text-sm text-muted-foreground">
            Manage general and profession-specific test questions.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setImportOpen(true)}>
            <Upload className="size-4" />
            Import CSV
          </Button>
          <Button onClick={openCreate}>
            <Plus className="size-4" />
            Add Question
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
          <Input
            className="pl-8"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <Select value={cefrLevel} onValueChange={(v) => { setCefrLevel(v); setPage(1); }}>
          <SelectTrigger className="w-full lg:w-36">
            <SelectValue placeholder="CEFR" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All levels</SelectItem>
            {CEFR_LEVELS.map((l) => (
              <SelectItem key={l} value={l}>{l}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={skillTag} onValueChange={(v) => { setSkillTag(v); setPage(1); }}>
          <SelectTrigger className="w-full lg:w-40">
            <SelectValue placeholder="Skill" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All skills</SelectItem>
            {SKILL_TAGS.map((t) => (
              <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={professionId} onValueChange={(v) => { setProfessionId(v); setPage(1); }}>
          <SelectTrigger className="w-full lg:w-44">
            <SelectValue placeholder="Profession" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All professions</SelectItem>
            <SelectItem value={GENERAL_PROFESSION_FILTER}>
              General (no profession)
            </SelectItem>
            {professionsQuery.data?.map((p) => (
              <SelectItem key={p.id} value={p.id}>{p.nameEn}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {questionsQuery.isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : questionsQuery.data?.data.length === 0 ? (
        <EmptyState
          title="No questions found"
          description="Create your first question or adjust your filters."
          actionLabel="Add Question"
          onAction={openCreate}
          icon="question"
        />
      ) : (
        <>
          <div className="rounded-lg border">
              <Table className="mobile-card-table">
              <TableHeader>
                <TableRow>
                  <TableHead>Question</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead>Skill</TableHead>
                  <TableHead>Profession</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {questionsQuery.data?.data.map((question) => (
                  <TableRow key={question.id}>
                    <TableCell data-label="Question" className="max-w-xs truncate font-medium">
                      {question.questionText}
                    </TableCell>
                    <TableCell data-label="Level">
                      <Badge variant="outline">{question.cefrLevel}</Badge>
                    </TableCell>
                    <TableCell data-label="Skill" className="capitalize">{question.skillTag}</TableCell>
                    <TableCell data-label="Profession">
                      {question.professionId
                        ? professionMap.get(question.professionId) ?? "—"
                        : "General"}
                    </TableCell>
                    <TableCell data-label="Status">
                      <Badge variant={question.isActive ? "default" : "secondary"}>
                        {question.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell data-label="Actions">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon-sm">
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => setPreviewQuestion(question)}>
                            <Eye className="size-4" /> Preview
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => openEdit(question)}>
                            <Pencil className="size-4" /> Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => setDeleteTarget(question)}
                          >
                            <Trash2 className="size-4" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {totalPages > 1 ? (
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Page {page} of {totalPages} ({questionsQuery.data?.total} total)
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          ) : null}
        </>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingQuestion ? "Edit Question" : "Create Question"}
            </DialogTitle>
            <DialogDescription>
              Fill in all fields. Questions are randomly sampled during tests.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={form.handleSubmit((values) => saveMutation.mutate(values))}
          >
            <QuestionFormFields
              form={form}
              professions={professionsQuery.data ?? []}
            />
            {Object.keys(form.formState.errors).length > 0 ? (
              <p className="text-sm text-destructive">
                Please fix validation errors before saving.
              </p>
            ) : null}
            <DialogFooter className="mt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={saveMutation.isPending}>
                {saveMutation.isPending ? "Saving..." : "Save Question"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!previewQuestion} onOpenChange={() => setPreviewQuestion(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Question Preview</DialogTitle>
            <DialogDescription>How this appears to test takers.</DialogDescription>
          </DialogHeader>
          {previewQuestion ? (
            <div className="space-y-4">
              <p className="font-medium">{previewQuestion.questionText}</p>
              <div className="space-y-2">
                {[
                  previewQuestion.optionA,
                  previewQuestion.optionB,
                  previewQuestion.optionC,
                  previewQuestion.optionD,
                ].map((opt, i) => (
                  <div
                    key={i}
                    className={`rounded-md border px-3 py-2 text-sm ${
                      i === previewQuestion.correctOption
                        ? "border-primary bg-primary/5"
                        : ""
                    }`}
                  >
                    {String.fromCharCode(65 + i)}. {opt}
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                {previewQuestion.explanation}
              </p>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      <CsvImportDialog
        open={importOpen}
        onOpenChange={setImportOpen}
        title="Import questions from CSV"
        noun="question"
        templateCsv={QUESTION_CSV_TEMPLATE}
        templateFileName="deutschpro-questions-template.csv"
        runImport={importQuestionsCsv}
        onImported={(result) => {
          queryClient.invalidateQueries({ queryKey: ["admin", "questions"] });
          toast.success(
            `Imported ${result.inserted} question${result.inserted === 1 ? "" : "s"}` +
              (result.duplicateRows ? ` · ${result.duplicateRows} duplicates skipped` : "")
          );
        }}
        columnsHelp={
          <>
            <p>
              Required: <code>question_text</code>, <code>option_a</code>–<code>option_d</code>,{" "}
              <code>correct_option</code> (A–D), <code>cefr_level</code> (A1–C2),{" "}
              <code>skill_tag</code> (grammar, vocabulary, reading, comprehension).
            </p>
            <p>
              Optional: <code>explanation</code>, <code>profession</code> (profession slug, blank
              = general), <code>difficulty_score</code> (1–10, default 5), <code>is_active</code>{" "}
              (default true). Questions that already exist in the same scope are skipped.
            </p>
          </>
        }
      />

      <AlertDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete question?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The question will be permanently
              removed from the bank.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
