"use client";

import { useState } from "react";
import { useMeals } from "@/hooks/useMeals";
import { useToastContext } from "@/contexts/ToastContext";
import { exportMealsAsJSON } from "@/lib/storage";
import ConfirmDialog from "@/components/ConfirmDialog";

export default function SettingsPage() {
  const { stats, clearAll } = useMeals();
  const { addToast } = useToastContext();
  const [showClearDialog, setShowClearDialog] = useState(false);

  const handleClearData = () => {
    clearAll();
    setShowClearDialog(false);
    addToast("All data cleared", "info");
  };

  const handleExport = () => {
    exportMealsAsJSON();
    addToast("Data exported!", "success");
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-6 md:py-10">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted mt-1">Manage your data</p>
      </header>

      {/* Stats Section */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Statistics</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-card border border-border rounded-xl text-center">
            <div className="text-2xl font-bold text-foreground">
              {stats.totalMeals}
            </div>
            <div className="text-sm text-muted mt-1">meals logged</div>
          </div>
          <div className="p-4 bg-card border border-border rounded-xl text-center">
            <div className="text-2xl font-bold text-foreground">
              {stats.daysTracked}
            </div>
            <div className="text-sm text-muted mt-1">days tracked</div>
          </div>
          <div className="p-4 bg-card border border-border rounded-xl text-center">
            <div className="text-2xl font-bold text-foreground">
              {stats.averageDailyCalories.toLocaleString()}
            </div>
            <div className="text-sm text-muted mt-1">avg cal/day</div>
          </div>
        </div>
      </section>

      {/* Data Management Section */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Data Management</h2>
        <div className="space-y-3">
          {/* Export Button */}
          <button
            onClick={handleExport}
            disabled={stats.totalMeals === 0}
            className="w-full flex items-center justify-between p-4 bg-card border border-border rounded-xl
                       hover:bg-muted-light disabled:opacity-50 disabled:cursor-not-allowed
                       transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-primary">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              <span className="font-medium text-foreground">Export as JSON</span>
            </div>
          </button>

          {/* Clear Data Button */}
          <button
            onClick={() => setShowClearDialog(true)}
            disabled={stats.totalMeals === 0}
            className="w-full flex items-center justify-between p-4 bg-card border border-danger/30 rounded-xl
                       hover:bg-danger-light disabled:opacity-50 disabled:cursor-not-allowed
                       transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-danger">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
              <span className="font-medium text-danger">Clear All Data</span>
            </div>
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">About</h2>
        <div className="p-4 bg-card border border-border rounded-xl">
          <h3 className="font-medium text-foreground mb-2">AI Calorie Tracker</h3>
          <p className="text-sm text-muted mb-4">
            Type what you ate in plain English and get an instant AI-powered calorie estimate. 
            All your data is stored locally in your browser — nothing is sent to any server 
            except the meal description for estimation.
          </p>
          <div className="p-3 bg-warning-light border border-warning/20 rounded-lg">
            <p className="text-sm text-foreground">
              <strong>Disclaimer:</strong> Calorie estimates are approximate and may be inaccurate. 
              This app is not intended as medical advice. Consult a healthcare professional for 
              dietary guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={showClearDialog}
        title="Clear All Data?"
        message="This will permanently delete all your logged meals. This action cannot be undone."
        confirmLabel="Clear All"
        cancelLabel="Cancel"
        onConfirm={handleClearData}
        onCancel={() => setShowClearDialog(false)}
        variant="danger"
      />
    </div>
  );
}
