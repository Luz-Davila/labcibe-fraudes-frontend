import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Loader2, Inbox } from "lucide-react";

import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { API_URL } from "@/lib/config";

interface Fraud {
  id: number;
  impostorDetails: string;
  contactInfo: string;
  comments: string;
  createdAt: string;
}

const Reports = () => {
  const [reports, setReports] = useState<Fraud[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await fetch(`${API_URL}/api/Fraud`);
        if (!response.ok) throw new Error("No se pudieron cargar los reportes.");
        const data = await response.json();
        setReports(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Ocurrió un error inesperado."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main id="main-content" className="flex-1 mt-20">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">
              Reportes de fraude
            </h1>
            <p className="text-muted-foreground mb-10">
              Listado público de reportes registrados por la comunidad.
            </p>

            {loading && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="w-5 h-5 animate-spin" />
                Cargando reportes...
              </div>
            )}

            {!loading && error && (
              <div className="flex items-center gap-2 text-destructive bg-destructive/10 rounded-lg px-4 py-3">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                {error}
              </div>
            )}

            {!loading && !error && reports.length === 0 && (
              <div className="flex flex-col items-center gap-3 text-muted-foreground py-16 text-center">
                <Inbox className="w-10 h-10" />
                <p>Todavía no hay reportes registrados.</p>
              </div>
            )}

            {!loading && !error && reports.length > 0 && (
              <div className="space-y-4">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className="rounded-xl border border-border bg-card p-5 shadow-soft"
                  >
                    <div className="flex justify-between items-start gap-4 mb-2">
                      <h3 className="font-semibold text-lg">
                        {report.impostorDetails}
                      </h3>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(report.createdAt).toLocaleString("es-CR")}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">Contacto:</span>{" "}
                      {report.contactInfo}
                    </p>
                    {report.comments && (
                      <p className="text-sm">{report.comments}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            <Link
              to="/reportar-estafa"
              className="inline-flex items-center gap-2 mt-10 text-primary hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver al formulario de reportes
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Reports;