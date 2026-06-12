import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ShieldAlert, ArrowLeft, Loader2, CheckCircle2, XCircle } from "lucide-react";

import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import heroImage from "@/assets/hero-cyber.jpg";
import { API_URL } from "@/lib/config";

type Status = "idle" | "loading" | "success" | "error";

const ReportFraud = () => {
  const [impostorDetails, setImpostorDetails] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [comments, setComments] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!impostorDetails.trim() || !contactInfo.trim()) {
      setStatus("error");
      setErrorMessage("Por favor complete los campos obligatorios.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch(`${API_URL}/api/Fraud`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          impostorDetails,
          contactInfo,
          comments,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.title || "No se pudo enviar el reporte.");
      }

      setStatus("success");
      setImpostorDetails("");
      setContactInfo("");
      setComments("");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Ocurrió un error inesperado."
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main
        id="main-content"
        className="relative flex-1 overflow-hidden mt-20"
      >
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-15"
          style={{ backgroundImage: `url(${heroImage})` }}
        />

        <section className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-foreground/10 backdrop-blur-sm mb-6">
              <ShieldAlert className="w-8 h-8 text-primary-foreground" />
            </div>

            <p className="text-sm sm:text-base uppercase tracking-[0.2em] text-primary-foreground/70 mb-3">
              LabCIBE-UNA
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Reportar un fraude
            </h1>

            <p className="text-base sm:text-lg text-primary-foreground/90 mb-10 leading-relaxed">
              Complete el siguiente formulario con los detalles del incidente.
              Su reporte será registrado y podrá ser consultado en la sección
              de reportes públicos.
            </p>

            <form
              onSubmit={handleSubmit}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 space-y-6 shadow-medium"
            >
              <div>
                <label
                  htmlFor="impostorDetails"
                  className="block text-sm font-semibold text-primary-foreground mb-2"
                >
                  Detalles del impostor *
                </label>
                <textarea
                  id="impostorDetails"
                  value={impostorDetails}
                  onChange={(e) => setImpostorDetails(e.target.value)}
                  rows={3}
                  placeholder="Nombre, alias, empresa o cómo se identificó la persona"
                  className="w-full rounded-lg bg-background/90 text-foreground px-4 py-3 outline-none focus:ring-2 focus:ring-secondary transition"
                />
              </div>

              <div>
                <label
                  htmlFor="contactInfo"
                  className="block text-sm font-semibold text-primary-foreground mb-2"
                >
                  Número, correo o usuario de contacto *
                </label>
                <input
                  id="contactInfo"
                  type="text"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="Ej: +506 8888-8888, correo@ejemplo.com, @usuario"
                  className="w-full rounded-lg bg-background/90 text-foreground px-4 py-3 outline-none focus:ring-2 focus:ring-secondary transition"
                />
              </div>

              <div>
                <label
                  htmlFor="comments"
                  className="block text-sm font-semibold text-primary-foreground mb-2"
                >
                  Comentarios del caso
                </label>
                <textarea
                  id="comments"
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  rows={4}
                  placeholder="Describa qué ocurrió, cómo lo contactaron, qué le solicitaron, etc."
                  className="w-full rounded-lg bg-background/90 text-foreground px-4 py-3 outline-none focus:ring-2 focus:ring-secondary transition"
                />
              </div>

              {status === "success" && (
                <div className="flex items-center gap-2 text-green-300 bg-green-900/30 rounded-lg px-4 py-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>¡Reporte enviado correctamente! Gracias por su colaboración.</span>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2 text-red-300 bg-red-900/30 rounded-lg px-4 py-3">
                  <XCircle className="w-5 h-5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 items-center pt-2">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary hover:bg-secondary/90 disabled:opacity-60 text-secondary-foreground rounded-full font-semibold shadow-medium transition-all duration-300 hover:scale-105 w-full sm:w-auto"
                >
                  {status === "loading" && (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  )}
                  {status === "loading" ? "Enviando..." : "Enviar reporte"}
                </button>

                <Link
                  to="/reportes"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 rounded-full font-semibold transition-all duration-300 w-full sm:w-auto justify-center"
                >
                  Ver reportes
                </Link>
              </div>
            </form>

            <Link
              to="/"
              className="inline-flex items-center gap-2 mt-8 text-primary-foreground/80 hover:text-primary-foreground transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver al inicio
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ReportFraud;