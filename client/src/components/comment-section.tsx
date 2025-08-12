import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { Comment, User } from "@shared/schema";

interface CommentSectionProps {
  projectId: string;
  isAuthenticated: boolean;
}

export default function CommentSection({ projectId, isAuthenticated }: CommentSectionProps) {
  const { toast } = useToast();
  const [newComment, setNewComment] = useState("");

  const { data: comments, isLoading } = useQuery<(Comment & { user: User })[]>({
    queryKey: ["/api/projects", projectId, "comments"],
    retry: false,
  });

  const createCommentMutation = useMutation({
    mutationFn: async (content: string) => {
      const response = await apiRequest("POST", `/api/projects/${projectId}/comments`, {
        content,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects", projectId, "comments"] });
      setNewComment("");
      toast({
        title: "Comentário adicionado!",
        description: "Seu comentário foi publicado com sucesso",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Erro",
        description: "Não foi possível adicionar o comentário",
        variant: "destructive",
      });
    },
  });

  const deleteCommentMutation = useMutation({
    mutationFn: async (commentId: string) => {
      await apiRequest("DELETE", `/api/comments/${commentId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects", projectId, "comments"] });
      toast({
        title: "Comentário removido",
        description: "O comentário foi removido com sucesso",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Erro",
        description: "Não foi possível remover o comentário",
        variant: "destructive",
      });
    },
  });

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    if (!isAuthenticated) {
      toast({
        title: "Login necessário",
        description: "Faça login para comentar nos projetos",
        variant: "destructive",
      });
      return;
    }
    
    createCommentMutation.mutate(newComment.trim());
  };

  const handleDeleteComment = (commentId: string) => {
    if (window.confirm("Tem certeza que deseja remover este comentário?")) {
      deleteCommentMutation.mutate(commentId);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6" data-testid={`comments-section-${projectId}`}>
      <h4 className="text-lg font-semibold text-gray-900">Comentários</h4>

      {/* Comment Form */}
      {isAuthenticated && (
        <form onSubmit={handleSubmitComment} className="space-y-4">
          <Textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Escreva seu comentário..."
            className="w-full resize-none"
            rows={3}
            data-testid={`input-comment-${projectId}`}
          />
          <Button 
            type="submit"
            disabled={!newComment.trim() || createCommentMutation.isPending}
            className="bg-primary hover:bg-blue-600"
            data-testid={`button-submit-comment-${projectId}`}
          >
            {createCommentMutation.isPending ? (
              <>
                <i className="fas fa-spinner fa-spin mr-2"></i>
                Enviando...
              </>
            ) : (
              <>
                <i className="fas fa-paper-plane mr-2"></i>
                Comentar
              </>
            )}
          </Button>
        </form>
      )}

      {!isAuthenticated && (
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <p className="text-gray-600 mb-3">Faça login para comentar neste projeto</p>
          <a 
            href="/api/login"
            className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
            data-testid="button-login-to-comment"
          >
            Entrar
          </a>
        </div>
      )}

      {/* Comments List */}
      {isLoading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
              </div>
              <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
              <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {comments?.map((comment) => (
            <div 
              key={comment.id} 
              className="bg-gray-50 p-4 rounded-lg"
              data-testid={`comment-${comment.id}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <img 
                    src={comment.user.profileImageUrl || `https://ui-avatars.com/api/?name=${comment.user.firstName}+${comment.user.lastName}&background=3B82F6&color=fff`}
                    alt={`${comment.user.firstName} ${comment.user.lastName}`}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-gray-900" data-testid={`text-comment-author-${comment.id}`}>
                      {comment.user.firstName} {comment.user.lastName}
                    </p>
                    <p className="text-xs text-gray-500" data-testid={`text-comment-date-${comment.id}`}>
                      {formatDate(comment.createdAt)}
                    </p>
                  </div>
                </div>
                {/* TODO: Only show delete button for comment author or admin */}
                {isAuthenticated && (
                  <button
                    onClick={() => handleDeleteComment(comment.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    disabled={deleteCommentMutation.isPending}
                    data-testid={`button-delete-comment-${comment.id}`}
                  >
                    <i className="fas fa-trash text-sm"></i>
                  </button>
                )}
              </div>
              <p className="text-gray-700 leading-relaxed" data-testid={`text-comment-content-${comment.id}`}>
                {comment.content}
              </p>
            </div>
          ))}

          {comments?.length === 0 && (
            <div className="text-center py-8">
              <i className="fas fa-comments text-3xl text-gray-300 mb-3"></i>
              <p className="text-gray-500">Nenhum comentário ainda</p>
              <p className="text-sm text-gray-400">Seja o primeiro a comentar!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
