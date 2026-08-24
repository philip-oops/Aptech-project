import { useState } from 'react';

const CATEGORIES = ['Iconic', 'Modern', 'Suspension', 'Historic', 'Cable-stayed', 'Pedestrian'];

export default function BridgeGrid({
  bridges,
  activeCategory,
  setActiveCategory,
  onAddBridge,
  onUpdateBridge,
  onDeleteBridge,
}) {
  const [selectedBridge, setSelectedBridge] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [slideDirection, setSlideDirection] = useState('forward');

  // Custom Toast Notification State
  const [toast, setToast] = useState({ show: false, message: '', type: '', animating: false });

  // Custom Confirmation Delete State
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'Iconic',
    location: '',
    type: 'Suspension',
    description: '',
    image: '',
  });

  const currentIndex = CATEGORIES.indexOf(activeCategory);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === CATEGORIES.length - 1;

  const triggerToast = (message, type = 'success') => {
    setToast({ show: true, message, type, animating: true });
    
    // Start sliding out after 1.8s
    setTimeout(() => {
      setToast((prev) => ({ ...prev, animating: false }));
    }, 1800);

    // Hide completely after slide-out finishes (2.2s total)
    setTimeout(() => {
      setToast({ show: false, message: '', type: '', animating: false });
    }, 2200);
  };

  const handleNext = () => {
    if (isLast || !setActiveCategory) return;
    setSlideDirection('forward');
    setActiveCategory(CATEGORIES[currentIndex + 1]);
  };

  const handlePrev = () => {
    if (isFirst || !setActiveCategory) return;
    setSlideDirection('backward');
    setActiveCategory(CATEGORIES[currentIndex - 1]);
  };

  const handleImageFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // CRUD Actions
  const openAddModal = () => {
    setFormData({
      name: '',
      category: activeCategory === 'Tour Around The World' ? 'Iconic' : activeCategory,
      location: '',
      type: 'Suspension',
      description: '',
      image: '',
    });
    setIsAdding(true);
  };

  const openEditModal = (bridge) => {
    setFormData(bridge);
    setIsEditing(true);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.location) return;
    onAddBridge(formData);
    setIsAdding(false);
    triggerToast('Bridge Added Successfully!', 'add');
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    onUpdateBridge(formData);
    setSelectedBridge(formData);
    setIsEditing(false);
    triggerToast('Bridge Updated Successfully!', 'edit');
  };

  const confirmDelete = () => {
    if (deleteTargetId) {
      onDeleteBridge(deleteTargetId);
      setDeleteTargetId(null);
      setSelectedBridge(null);
      triggerToast('Bridge Deleted Successfully!', 'delete');
    }
  };

  return (
    <section id="bridge-grid" className="max-w-7xl mx-auto px-6 py-12 scroll-mt-24">
      
      {/* Header display */}
      <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4 overflow-hidden">
        
        {/* Category Controls */}
        <div className="flex items-center gap-3">
          {!isFirst && activeCategory !== 'Tour Around The World' && (
            <button
              onClick={handlePrev}
              title="Previous Category"
              className="bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/15 text-blue-400 p-2 rounded-xl transition cursor-pointer flex items-center justify-center active:scale-95 shadow-lg group"
            >
              <svg
                className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </button>
          )}

          <div
            key={activeCategory}
            className={`inline-block transition-all duration-300 ${
              slideDirection === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left'
            }`}
          >
            <h2 className="text-2xl font-extrabold text-blue-400 tracking-wide">
              {activeCategory}
            </h2>
          </div>

          {!isLast && activeCategory !== 'Tour Around The World' && (
            <button
              onClick={handleNext}
              title="Next Category"
              className="bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/15 text-blue-400 p-2 rounded-xl transition cursor-pointer flex items-center justify-center active:scale-95 shadow-lg group"
            >
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          )}
        </div>

        {/* Action Badge & Add Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={openAddModal}
            className="text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 border border-blue-500 px-3 py-1.5 rounded-full transition cursor-pointer shadow-md"
          >
            + Add Bridge
          </button>
          <span className="text-xs font-semibold text-blue-300 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md">
            {bridges.length} structures listed
          </span>
        </div>
      </div>

      {/* Grid Display */}
      <div 
        key={`grid-${activeCategory}`} 
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${
          slideDirection === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left'
        }`}
      >
        {bridges.map((bridge) => (
          <div
            key={bridge.id}
            className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-white/25 hover:bg-slate-900/60 transition duration-300 shadow-2xl"
          >
            <div>
              <div className="relative h-40 w-full overflow-hidden bg-slate-950">
                <img
                  src={bridge.image || 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=800&q=80'}
                  alt={bridge.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                <span className="absolute top-3 right-3 bg-slate-950/70 backdrop-blur-md text-blue-300 text-[10px] px-2.5 py-1 rounded-full font-semibold border border-white/10">
                  {bridge.type}
                </span>
              </div>

              <div className="p-4">
                <h3 className="text-base font-bold text-white truncate">{bridge.name}</h3>
                <p className="text-blue-400 text-xs font-medium mb-2.5">📍 {bridge.location}</p>
                <p className="text-slate-300 text-xs leading-relaxed line-clamp-2">
                  {bridge.description}
                </p>
              </div>
            </div>

            <div className="px-4 pb-4 pt-1 flex items-center justify-between">
              <button
                onClick={() => setSelectedBridge(bridge)}
                className="text-xs text-blue-400 hover:text-blue-300 font-semibold cursor-pointer flex items-center gap-1.5 transition"
              >
                See Details →
              </button>
              <button
                onClick={() => setDeleteTargetId(bridge.id)}
                className="text-[11px] text-red-400/80 hover:text-red-400 font-medium transition cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CUSTOM ANIMATED SLIDE TOAST NOTIFICATION WITH BLUR SCREEN */}
      {toast.show && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4 transition duration-300 pointer-events-none">
          <div
            className={`bg-slate-900/90 border border-white/20 px-8 py-5 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-3.5 text-white font-bold text-base transition-all duration-500 transform ${
              toast.animating
                ? 'translate-x-0 opacity-100 scale-100'
                : 'translate-x-full opacity-0 scale-95'
            }`}
          >
            <span className="text-2xl">
              {toast.type === 'delete' ? '🗑️' : toast.type === 'edit' ? '✏️' : '✨'}
            </span>
            <span className={toast.type === 'delete' ? 'text-red-400' : 'text-blue-400'}>
              {toast.message}
            </span>
          </div>
        </div>
      )}

      {/* CUSTOM DELETE CONFIRMATION MODAL */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-white/20 rounded-2xl max-w-sm w-full p-6 text-center shadow-2xl backdrop-blur-2xl">
            <span className="text-3xl block mb-2">⚠️</span>
            <h3 className="text-lg font-bold text-white mb-2">Delete Bridge Entry?</h3>
            <p className="text-slate-400 text-xs mb-6">Are you sure you want to remove this bridge from your catalog?</p>
            
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setDeleteTargetId(null)}
                className="bg-white/10 hover:bg-white/20 text-white text-xs px-4 py-2 rounded-xl transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="bg-red-600 hover:bg-red-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition cursor-pointer"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Glass Detail Modal (READ) */}
      {selectedBridge && !isEditing && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900/90 border border-white/20 rounded-2xl max-w-md w-full overflow-hidden relative shadow-2xl backdrop-blur-2xl">
            <button
              onClick={() => setSelectedBridge(null)}
              className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white w-8 h-8 rounded-full flex items-center justify-center text-xs z-10 cursor-pointer border border-white/20"
            >
              ✕
            </button>
            <img src={selectedBridge.image || 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=800&q=80'} alt={selectedBridge.name} className="w-full h-52 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-1">{selectedBridge.name}</h3>
              <p className="text-blue-400 text-xs font-medium mb-3">📍 {selectedBridge.location} • {selectedBridge.type}</p>
              <p className="text-slate-300 text-xs leading-relaxed mb-6">{selectedBridge.description}</p>
              
              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  onClick={() => openEditModal(selectedBridge)}
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 py-2 rounded-xl transition cursor-pointer font-semibold"
                >
                  Edit Entry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Form (CREATE / EDIT) */}
      {(isAdding || isEditing) && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900/95 border border-white/20 rounded-2xl max-w-md w-full p-6 relative shadow-2xl backdrop-blur-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => { setIsAdding(false); setIsEditing(false); }}
              className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white w-8 h-8 rounded-full flex items-center justify-center text-xs cursor-pointer border border-white/20"
            >
              ✕
            </button>
            <h3 className="text-lg font-bold text-white mb-4">
              {isEditing ? 'Edit Bridge' : 'Add New Bridge'}
            </h3>

            <form onSubmit={isEditing ? handleEditSubmit : handleAddSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Bridge Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-white focus:border-blue-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-white focus:border-blue-500 outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c} className="bg-slate-900 text-white">{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Structure Type</label>
                  <input
                    type="text"
                    required
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-white focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Location</label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-white focus:border-blue-500 outline-none"
                />
              </div>

              {/* IMAGE FILE UPLOAD FROM PC */}
              <div>
                <label className="block text-slate-400 mb-1">Upload Image from Computer</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFileUpload}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-1.5 text-slate-300 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-500 cursor-pointer"
                />
              </div>

              <div className="flex items-center gap-2 text-[10px] text-slate-500 uppercase font-semibold my-1">
                <span className="h-[1px] bg-white/10 flex-1"></span>
                <span>or use web URL</span>
                <span className="h-[1px] bg-white/10 flex-1"></span>
              </div>

              {/* IMAGE WEB URL */}
              <div>
                <label className="block text-slate-400 mb-1">Image Web URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-white focus:border-blue-500 outline-none"
                />
              </div>

              {/* Image Preview */}
              {formData.image && (
                <div className="mt-2">
                  <span className="block text-[10px] text-slate-400 mb-1">Image Preview:</span>
                  <img
                    src={formData.image}
                    alt="Preview"
                    className="w-full h-28 object-cover rounded-xl border border-white/10"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                </div>
              )}

              <div>
                <label className="block text-slate-400 mb-1">Description</label>
                <textarea
                  rows="3"
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-white focus:border-blue-500 outline-none resize-none"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => { setIsAdding(false); setIsEditing(false); }}
                  className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-2 rounded-xl transition cursor-pointer"
                >
                  {isEditing ? 'Save Changes' : 'Add Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
}