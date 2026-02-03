module.exports = {
  dependency: {
    platforms: {
      android: {
        packageImportPath: 'import com.markdownnative.MarkdownPackage;',
        packageInstance: 'new MarkdownPackage()',
      },
      ios: {},
    },
  },
};
