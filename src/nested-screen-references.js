export const NestedScreenReferences = {
  provide() {
    const requests = new Map();
    return {
      nestedScreenReferences: {
        isMissing: (id) => this.missingNestedScreenIds[id] === true,
        load: (id) => {
          const request = this.$dataProvider.getScreen(id);
          const previous = requests.get(id);
          if (previous?.request === request) {
            return previous.result;
          }

          const result = request.catch((error) => {
            if (error?.response?.status !== 404) {
              throw error;
            }
            return null;
          }).then((response) => {
            if (requests.get(id)?.request === request) {
              if (response) {
                this.$delete(this.missingNestedScreenIds, id);
              } else {
                this.$set(this.missingNestedScreenIds, id, true);
              }
            }
            return response;
          });

          requests.set(id, { request, result });
          return result;
        }
      }
    };
  },
  data() {
    return { missingNestedScreenIds: {} };
  },
};
