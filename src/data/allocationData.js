const STORAGE_KEY = 'seminar_auditorium_allocations';

export const INITIAL_AUDITORIUMS = [
  {
    id: 'aud-1',
    name: 'Main Auditorium (Block A)',
    capacity: 500,
    isBooked: false,
    allocation: null,
  },
  {
    id: 'aud-2',
    name: 'APJ Seminar Hall (Block B)',
    capacity: 150,
    isBooked: false,
    allocation: null,
  },
  {
    id: 'aud-3',
    name: 'Conference Room 101 (Admin Wing)',
    capacity: 80,
    isBooked: true,
    allocation: null,
  },
  {
    id: 'aud-4',
    name: 'CV Raman Hall (Block C)',
    capacity: 200,
    isBooked: false,
    allocation: null,
  },
  {
    id: 'aud-5',
    name: 'Mini Auditorium (Block D)',
    capacity: 120,
    isBooked: true,
    allocation: null,
  },
];

export function getAuditoriums() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return INITIAL_AUDITORIUMS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : INITIAL_AUDITORIUMS;
  } catch {
    return INITIAL_AUDITORIUMS;
  }
}

function saveAuditoriums(auditoriums) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(auditoriums));
  } catch {
    // Ignore storage errors
  }
}

export function allocateStudentsToAuditorium({
  auditoriumId,
  studentGroup,
  studentCount,
  eventTitle,
}) {
  const trimmedGroup = studentGroup.trim();
  const trimmedTitle = eventTitle.trim();
  const count = Number(studentCount);

  if (!auditoriumId || !trimmedGroup || !trimmedTitle || !count || count <= 0) {
    return {
      success: false,
      message: 'Please fill in all fields with a valid student count.',
    };
  }

  const auditoriums = getAuditoriums();
  const target = auditoriums.find((item) => item.id === auditoriumId);

  if (!target) {
    return { success: false, message: 'Selected auditorium not found.' };
  }

  if (target.isBooked || target.allocation) {
    return {
      success: false,
      message: 'This auditorium is not free.',
    };
  }

  if (count > target.capacity) {
    return {
      success: false,
      message: `Student count (${count}) exceeds ${target.name} capacity (${target.capacity}).`,
    };
  }

  const updated = auditoriums.map((item) =>
    item.id === auditoriumId
      ? {
          ...item,
          allocation: {
            studentGroup: trimmedGroup,
            studentCount: count,
            eventTitle: trimmedTitle,
          },
        }
      : item
  );

  saveAuditoriums(updated);
  return { success: true, auditoriums: updated };
}

export function releaseAllocation(auditoriumId) {
  const auditoriums = getAuditoriums();
  const updated = auditoriums.map((item) =>
    item.id === auditoriumId ? { ...item, allocation: null } : item
  );
  saveAuditoriums(updated);
  return updated;
}
