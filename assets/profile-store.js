(() => {
  const REGISTRY_KEY = "db_hypertrophy_profiles_v1";
  const LEGACY_INTAKE_KEY = "db_hypertrophy_measurements_v1";
  const LEGACY_WORKOUT_KEY = "db_hypertrophy_workspace_v2";
  let registry;

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return `profile-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }

  function getIntakeStorageKey(profileId) {
    const activeId = profileId || (getActiveProfile() && getActiveProfile().id);
    if (!activeId) throw new Error("No active profile is selected.");
    return `${LEGACY_INTAKE_KEY}__${activeId}`;
  }

  function getWorkoutStorageKey(profileId) {
    const activeId = profileId || (getActiveProfile() && getActiveProfile().id);
    if (!activeId) throw new Error("No active profile is selected.");
    return `${LEGACY_WORKOUT_KEY}__${activeId}`;
  }

  function persistRegistry() {
    localStorage.setItem(REGISTRY_KEY, JSON.stringify(registry));
  }

  function readRegistry() {
    if (registry) return registry;

    const savedRegistry = localStorage.getItem(REGISTRY_KEY);
    if (savedRegistry) {
      try {
        const parsed = JSON.parse(savedRegistry);
        if (!parsed || !Array.isArray(parsed.profiles)) {
          throw new Error("Profile registry must contain a profiles array.");
        }

        const profiles = parsed.profiles.filter(profile =>
          profile &&
          typeof profile.id === "string" &&
          typeof profile.name === "string"
        );
        const activeProfileId = profiles.some(profile => profile.id === parsed.activeProfileId)
          ? parsed.activeProfileId
          : (profiles[0] ? profiles[0].id : null);

        const hasLegacyData =
          localStorage.getItem(LEGACY_INTAKE_KEY) !== null ||
          localStorage.getItem(LEGACY_WORKOUT_KEY) !== null;
        const legacyProfileId = profiles.some(profile => profile.id === parsed.legacyProfileId)
          ? parsed.legacyProfileId
          : (hasLegacyData && profiles[0] ? profiles[0].id : null);

        registry = { activeProfileId, legacyProfileId, profiles };
        if (
          activeProfileId !== parsed.activeProfileId ||
          legacyProfileId !== (parsed.legacyProfileId || null)
        ) {
          persistRegistry();
        }
        return registry;
      } catch (error) {
        console.error("Could not read the saved profile registry.", error);
        throw error;
      }
    }

    registry = { activeProfileId: null, legacyProfileId: null, profiles: [] };
    const legacyIntake = localStorage.getItem(LEGACY_INTAKE_KEY);
    const legacyWorkout = localStorage.getItem(LEGACY_WORKOUT_KEY);

    if (legacyIntake !== null || legacyWorkout !== null) {
      let profileName = "My Profile";
      if (legacyIntake) {
        try {
          const legacyData = JSON.parse(legacyIntake);
          if (typeof legacyData.name === "string" && legacyData.name.trim()) {
            profileName = legacyData.name.trim().slice(0, 60);
          }
        } catch (error) {
          console.warn("Could not read the legacy intake profile name; keeping its data for migration.", error);
        }
      }

      const profile = { id: createId(), name: profileName };
      registry.profiles.push(profile);
      registry.activeProfileId = profile.id;
      registry.legacyProfileId = profile.id;

      localStorage.setItem(
        getIntakeStorageKey(profile.id),
        legacyIntake !== null ? legacyIntake : JSON.stringify({ name: profileName })
      );
      if (legacyWorkout !== null) {
        localStorage.setItem(getWorkoutStorageKey(profile.id), legacyWorkout);
      }
      persistRegistry();
    }

    return registry;
  }

  function getProfiles() {
    return readRegistry().profiles.map(profile => ({ ...profile }));
  }

  function getActiveProfile() {
    const current = readRegistry();
    return current.profiles.find(profile => profile.id === current.activeProfileId) || null;
  }

  function createProfile(name) {
    const cleanName = typeof name === "string" ? name.trim().slice(0, 60) : "";
    if (!cleanName) {
      throw new Error("Enter a name for the new profile.");
    }

    const current = readRegistry();
    const profile = { id: createId(), name: cleanName };
    current.profiles.push(profile);
    current.activeProfileId = profile.id;
    localStorage.setItem(getIntakeStorageKey(profile.id), JSON.stringify({ name: cleanName }));
    persistRegistry();
    return { ...profile };
  }

  function ensureActiveProfile() {
    return getActiveProfile() || createProfile("My Profile");
  }

  function setActiveProfile(profileId) {
    const current = readRegistry();
    if (!current.profiles.some(profile => profile.id === profileId)) return false;
    current.activeProfileId = profileId;
    persistRegistry();
    return true;
  }

  function renameActiveProfile(name) {
    const current = readRegistry();
    const profile = current.profiles.find(item => item.id === current.activeProfileId);
    if (!profile) throw new Error("No active profile is selected.");
    profile.name = (typeof name === "string" ? name.trim() : "").slice(0, 60) || "Unnamed Profile";
    persistRegistry();
  }

  function deleteProfile(profileId) {
    const current = readRegistry();
    const profile = current.profiles.find(item => item.id === profileId);
    if (!profile) throw new Error("The selected profile is no longer available.");

    localStorage.removeItem(getIntakeStorageKey(profile.id));
    localStorage.removeItem(getWorkoutStorageKey(profile.id));
    if (current.legacyProfileId === profile.id) {
      localStorage.removeItem(LEGACY_INTAKE_KEY);
      localStorage.removeItem(LEGACY_WORKOUT_KEY);
      current.legacyProfileId = null;
    }

    current.profiles = current.profiles.filter(item => item.id !== profile.id);
    if (current.profiles.length === 0) {
      const replacement = { id: createId(), name: "My Profile" };
      current.profiles.push(replacement);
      current.activeProfileId = replacement.id;
      localStorage.setItem(
        getIntakeStorageKey(replacement.id),
        JSON.stringify({ name: replacement.name })
      );
    } else if (current.activeProfileId === profile.id) {
      current.activeProfileId = current.profiles[0].id;
    }

    persistRegistry();
  }

  window.ProfileStore = {
    createProfile,
    deleteProfile,
    ensureActiveProfile,
    getActiveProfile,
    getIntakeStorageKey,
    getProfiles,
    getWorkoutStorageKey,
    renameActiveProfile,
    setActiveProfile
  };

  window.renderProfileSelector = function (selectorId) {
    const selector = document.getElementById(selectorId);
    if (!selector) return;

    const activeProfile = getActiveProfile();
    selector.replaceChildren();
    getProfiles().forEach(profile => {
      const option = document.createElement("option");
      option.value = profile.id;
      option.textContent = profile.name;
      selector.appendChild(option);
    });
    if (activeProfile) selector.value = activeProfile.id;
  };

  window.switchProfile = function (profileId) {
    const activeProfile = getActiveProfile();
    if (activeProfile && activeProfile.id === profileId) return;
    if (!setActiveProfile(profileId)) {
      throw new Error("The selected profile is no longer available.");
    }
    window.location.reload();
  };

  window.createNewProfile = function () {
    const name = window.prompt("Name the new profile:");
    if (name === null) return;

    try {
      createProfile(name);
      window.location.reload();
    } catch (error) {
      window.alert(error.message);
    }
  };

  window.deleteActiveProfile = function () {
    const profile = getActiveProfile();
    if (!profile) throw new Error("No active profile is selected.");

    const confirmed = window.confirm(
      `Delete "${profile.name}" and all of its measurements and workout logs? This cannot be undone.`
    );
    if (!confirmed) return;

    try {
      deleteProfile(profile.id);
      window.location.reload();
    } catch (error) {
      window.alert(error.message);
    }
  };
})();
